(function() {
    'use strict';

    angular.module('bookshopApp', ['ngRoute', 'ngAnimate'])
        .config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
            $routeProvider
                .when('/', {
                    templateUrl: 'views/main.html',
                    controller: 'MainController',
                    controllerAs: 'vm'
                })
                .when('/book/:bookId', {
                    templateUrl: 'views/book-details.html',
                    controller: 'BookDetailsController',
                    controllerAs: 'vm'
                })
                .when('/wishlist', {
                    templateUrl: 'views/wishlist.html',
                    controller: 'WishlistController',
                    controllerAs: 'vm'
                })
                .when('/contact', {
                    templateUrl: 'views/contact.html',
                    controller: 'ContactController',
                    controllerAs: 'vm'
                })
                .otherwise({
                    redirectTo: '/'
                });

            // Use hashbang URLs for better compatibility
            $locationProvider.hashPrefix('!');
        }]);

})();