(function() {
    'use strict';

    angular.module('bookshopApp')
        .service('LocalStorageService', ['$window', LocalStorageService])
        .service('WishlistService', ['LocalStorageService', WishlistService])
        .service('UserPreferencesService', ['LocalStorageService', UserPreferencesService]);

    function LocalStorageService($window) {
        var storage = $window.localStorage;
        
        this.set = function(key, value) {
            try {
                storage.setItem(key, JSON.stringify(value));
                return true;
            } catch (e) {
                console.error('LocalStorage set error:', e);
                return false;
            }
        };

        this.get = function(key, defaultValue) {
            try {
                var item = storage.getItem(key);
                return item ? JSON.parse(item) : defaultValue;
            } catch (e) {
                console.error('LocalStorage get error:', e);
                return defaultValue;
            }
        };

        this.remove = function(key) {
            try {
                storage.removeItem(key);
                return true;
            } catch (e) {
                console.error('LocalStorage remove error:', e);
                return false;
            }
        };

        this.clear = function() {
            try {
                storage.clear();
                return true;
            } catch (e) {
                console.error('LocalStorage clear error:', e);
                return false;
            }
        };
    }

    function WishlistService(LocalStorageService) {
        var WISHLIST_KEY = 'bookshop_wishlist';
        var self = this;
        
        this.getWishlist = function() {
            return LocalStorageService.get(WISHLIST_KEY, []);
        };

        this.addToWishlist = function(book) {
            var wishlist = self.getWishlist();
            var exists = wishlist.some(function(item) {
                return item.id === book.id;
            });
            
            if (!exists) {
                wishlist.push({
                    id: book.id,
                    title: book.volumeInfo.title,
                    authors: book.volumeInfo.authors,
                    thumbnail: book.volumeInfo.imageLinks ? book.volumeInfo.imageLinks.thumbnail : null,
                    addedDate: new Date().toISOString()
                });
                LocalStorageService.set(WISHLIST_KEY, wishlist);
                return true;
            }
            return false;
        };

        this.removeFromWishlist = function(bookId) {
            var wishlist = self.getWishlist();
            var filteredWishlist = wishlist.filter(function(item) {
                return item.id !== bookId;
            });
            LocalStorageService.set(WISHLIST_KEY, filteredWishlist);
            return true;
        };

        this.isInWishlist = function(bookId) {
            var wishlist = self.getWishlist();
            return wishlist.some(function(item) {
                return item.id === bookId;
            });
        };

        this.getWishlistCount = function() {
            return self.getWishlist().length;
        };
    }

    function UserPreferencesService(LocalStorageService) {
        var PREFERENCES_KEY = 'bookshop_preferences';
        var defaultPreferences = {
            language: 'en',
            itemsPerPage: 20,
            theme: 'light',
            searchHistory: []
        };

        this.getPreferences = function() {
            return LocalStorageService.get(PREFERENCES_KEY, defaultPreferences);
        };

        this.updatePreferences = function(preferences) {
            var current = this.getPreferences();
            var updated = angular.extend(current, preferences);
            LocalStorageService.set(PREFERENCES_KEY, updated);
            return updated;
        };

        this.addToSearchHistory = function(searchTerm) {
            var prefs = this.getPreferences();
            var history = prefs.searchHistory || [];
            
            // Remove if already exists
            history = history.filter(function(term) {
                return term !== searchTerm;
            });
            
            // Add to beginning
            history.unshift(searchTerm);
            
            // Keep only last 10 searches
            history = history.slice(0, 10);
            
            this.updatePreferences({ searchHistory: history });
        };

        this.getSearchHistory = function() {
            return this.getPreferences().searchHistory || [];
        };
    }

})();