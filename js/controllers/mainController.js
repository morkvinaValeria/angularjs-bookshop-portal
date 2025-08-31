(function() {
    'use strict';

    angular.module('bookshopApp')
        .controller('MainController', ['BookService', '$location', 'WishlistService', 'UserPreferencesService', 'APP_CONFIG', 'TranslationService', MainController]);

        function MainController(BookService, $location, WishlistService, UserPreferencesService, APP_CONFIG, TranslationService) {
        var vm = this;
        
        // Properties
        vm.searchQuery = '';
        vm.books = [];
        vm.totalItems = 0;
        vm.currentPage = 1;
        vm.itemsPerPage = 20;
        vm.isLoading = false;
        vm.errorMessage = '';
        vm.hasSearched = false;
        vm.featuredBooks = [];
        vm.categories = APP_CONFIG.BOOK_CATEGORIES;
        vm.translateCategory = function(categoryName) {
            return TranslationService.translateCategory(categoryName);
        };

        // Methods
        vm.searchBooks = searchBooks;
        vm.loadMore = loadMore;
        vm.viewBookDetails = viewBookDetails;
        vm.searchByCategory = searchByCategory;
        vm.clearSearch = clearSearch;
        vm.getThumbnail = getThumbnail;
        vm.toggleWishlist = toggleWishlist;
        vm.isInWishlist = isInWishlist;

        // Initialize
        init();

        function init() {
            loadFeaturedBooks();
        }

        function loadFeaturedBooks() {
            vm.isLoading = true;
            BookService.searchBooks('bestsellers', 0, 8)
                .then(function(result) {
                    vm.featuredBooks = result.books;
                })
                .catch(function(error) {
                    console.error('Error loading featured books:', error);
                })
                .finally(function() {
                    vm.isLoading = false;
                });
        }

        function searchBooks(isFormValid) {
            // Form validation check
            if (isFormValid === false) {
                return;
            }
            
            if (!vm.searchQuery || vm.searchQuery.trim().length < 2) {
                vm.errorMessage = 'Please enter at least 2 characters to search';
                return;
            }
            
            if (vm.searchQuery.trim().length > 100) {
                vm.errorMessage = 'Search term cannot exceed 100 characters';
                return;
            }

            // Add to search history
            UserPreferencesService.addToSearchHistory(vm.searchQuery);

            vm.isLoading = true;
            vm.errorMessage = '';
            vm.currentPage = 1;
            vm.hasSearched = true;

            var prefs = UserPreferencesService.getPreferences();
            BookService.searchBooks(vm.searchQuery, 0, prefs.itemsPerPage || vm.itemsPerPage)
                .then(function(result) {
                    vm.books = result.books;
                    vm.totalItems = result.totalItems;
                })
                .catch(function(error) {
                    vm.errorMessage = 'Failed to search books. Please try again.';
                    vm.books = [];
                    vm.totalItems = 0;
                })
                .finally(function() {
                    vm.isLoading = false;
                });
        }

        function loadMore() {
            if (vm.isLoading || vm.books.length >= vm.totalItems) {
                return;
            }

            vm.isLoading = true;
            var startIndex = vm.currentPage * vm.itemsPerPage;

            BookService.searchBooks(vm.searchQuery, startIndex, vm.itemsPerPage)
                .then(function(result) {
                    vm.books = vm.books.concat(result.books);
                    vm.currentPage++;
                })
                .catch(function(error) {
                    vm.errorMessage = 'Failed to load more books.';
                })
                .finally(function() {
                    vm.isLoading = false;
                });
        }

        function viewBookDetails(book) {
            if (book && book.id) {
                $location.path('/book/' + book.id);
            }
        }

        function searchByCategory(category) {
            vm.searchQuery = category;
            searchBooks();
        }

        function clearSearch() {
            vm.searchQuery = '';
            vm.books = [];
            vm.totalItems = 0;
            vm.currentPage = 1;
            vm.hasSearched = false;
            vm.errorMessage = '';
        }

        function getThumbnail(book) {
            if (book.volumeInfo && book.volumeInfo.imageLinks) {
                return book.volumeInfo.imageLinks.thumbnail || book.volumeInfo.imageLinks.smallThumbnail;
            }
            return 'https://via.placeholder.com/150x200?text=No+Image';
        }

        function toggleWishlist(book) {
            if (WishlistService.isInWishlist(book.id)) {
                WishlistService.removeFromWishlist(book.id);
            } else {
                WishlistService.addToWishlist(book);
            }
        }

        function isInWishlist(bookId) {
            return WishlistService.isInWishlist(bookId);
        }
    }

})();