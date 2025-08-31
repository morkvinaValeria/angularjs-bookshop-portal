(function() {
    'use strict';

    angular.module('bookshopApp')
        .controller('WishlistController', ['WishlistService', '$location', WishlistController]);

    function WishlistController(WishlistService, $location) {
        var vm = this;
        
        // Properties
        vm.wishlist = [];

        // Methods
        vm.viewBookDetails = viewBookDetails;
        vm.removeFromWishlist = removeFromWishlist;
        vm.clearWishlist = clearWishlist;

        // Initialize
        init();

        function init() {
            loadWishlist();
        }

        function loadWishlist() {
            vm.wishlist = WishlistService.getWishlist();
        }

        function viewBookDetails(bookId) {
            if (bookId) {
                $location.path('/book/' + bookId);
            }
        }

        function removeFromWishlist(bookId) {
            WishlistService.removeFromWishlist(bookId);
            loadWishlist(); // Refresh the list
        }

        function clearWishlist() {
            if (confirm('Are you sure you want to remove all books from your wishlist?')) {
                vm.wishlist.forEach(function(item) {
                    WishlistService.removeFromWishlist(item.id);
                });
                loadWishlist();
            }
        }
    }

})();