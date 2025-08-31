(function() {
    'use strict';

    angular.module('bookshopApp')
        .controller('BookDetailsController', ['BookService', '$routeParams', '$location', 'WishlistService', 'TranslationService', '$scope', BookDetailsController]);

        function BookDetailsController(BookService, $routeParams, $location, WishlistService, TranslationService, $scope) {
        var vm = this;
        
        // Properties
        vm.book = null;
        vm.isLoading = false;
        vm.errorMessage = '';
        vm.bookId = $routeParams.bookId;

        // Methods
        vm.goBack = goBack;
        vm.getThumbnail = getThumbnail;
        vm.getAuthors = getAuthors;
    vm.getCategories = getCategories;
        vm.getPublishedDate = getPublishedDate;
        vm.getDescription = getDescription;
        vm.openPreviewLink = openPreviewLink;
        vm.toggleWishlist = toggleWishlist;
        vm.isInWishlist = isInWishlist;

        // Initialize
        init();

        function init() {
            if (vm.bookId) {
                loadBookDetails();
            } else {
                vm.errorMessage = 'No book ID provided';
            }
        }

        function loadBookDetails() {
            vm.isLoading = true;
            vm.errorMessage = '';

            BookService.getBookById(vm.bookId)
                .then(function(book) {
                    vm.book = book;
                })
                .catch(function(error) {
                    vm.errorMessage = 'Failed to load book details. Please try again.';
                    console.error('Error loading book details:', error);
                })
                .finally(function() {
                    vm.isLoading = false;
                });
        }

        function goBack() {
            $location.path('/');
        }

        function getThumbnail() {
            if (vm.book && vm.book.volumeInfo && vm.book.volumeInfo.imageLinks) {
                return vm.book.volumeInfo.imageLinks.medium || 
                       vm.book.volumeInfo.imageLinks.large ||
                       vm.book.volumeInfo.imageLinks.thumbnail || 
                       vm.book.volumeInfo.imageLinks.smallThumbnail;
            }
            return 'https://via.placeholder.com/300x400?text=No+Image';
        }

        function getAuthors() {
            if (vm.book && vm.book.volumeInfo && vm.book.volumeInfo.authors) {
                return vm.book.volumeInfo.authors.join(', ');
            }
            return 'Unknown Author';
        }

        function getCategories() {
            if (vm.book && vm.book.volumeInfo && vm.book.volumeInfo.categories) {
                // Translate category names where possible
                return vm.book.volumeInfo.categories.map(function(c) {
                    return TranslationService.translateCategory(c);
                }).join(', ');
            }
            return 'No categories available';
        }

        // Refresh translations for any cached data if the language changes
        $scope.$on('languageChanged', function(event, lang) {
            // nothing to cache right now besides the computed categories, which are computed on access
            // trigger digest to ensure views re-evaluate bindings
        });

        function getPublishedDate() {
            if (vm.book && vm.book.volumeInfo && vm.book.volumeInfo.publishedDate) {
                var date = new Date(vm.book.volumeInfo.publishedDate);
                return date.getFullYear();
            }
            return 'Unknown';
        }

        function getDescription() {
            if (vm.book && vm.book.volumeInfo && vm.book.volumeInfo.description) {
                return vm.book.volumeInfo.description;
            }
            return 'No description available.';
        }

        function openPreviewLink() {
            if (vm.book && vm.book.volumeInfo && vm.book.volumeInfo.previewLink) {
                window.open(vm.book.volumeInfo.previewLink, '_blank');
            }
        }

        function toggleWishlist() {
            if (vm.book) {
                if (WishlistService.isInWishlist(vm.book.id)) {
                    WishlistService.removeFromWishlist(vm.book.id);
                } else {
                    WishlistService.addToWishlist(vm.book);
                }
            }
        }

        function isInWishlist() {
            return vm.book ? WishlistService.isInWishlist(vm.book.id) : false;
        }
    }

})();