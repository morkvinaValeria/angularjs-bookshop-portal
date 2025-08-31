(function() {
    'use strict';

    angular.module('bookshopApp')
        .controller('AppController', ['WishlistService', '$scope', AppController]);

    function AppController(WishlistService, $scope) {
        var vm = this;
        
        // Properties
        vm.wishlistCount = 0;

        // Initialize
        init();

        function init() {
            updateWishlistCount();
            
            // Watch for changes in wishlist
            $scope.$watch(function() {
                return WishlistService.getWishlistCount();
            }, function(newCount) {
                vm.wishlistCount = newCount;
            });
        }

        function updateWishlistCount() {
            vm.wishlistCount = WishlistService.getWishlistCount();
        }
    }

})();