(function() {
    'use strict';

    angular.module('bookshopApp')
        .constant('APP_CONFIG', {
            APP_NAME: 'Bookshop Portal',
            VERSION: '1.0.0',
            API_BASE_URL: 'https://www.googleapis.com/books/v1',
            DEFAULT_ITEMS_PER_PAGE: 20,
            MAX_SEARCH_HISTORY: 10,
            SUPPORTED_LANGUAGES: ['en', 'es', 'fr', 'de'],
            BOOK_CATEGORIES: [
                'Fiction', 'Science Fiction', 'Fantasy', 'Mystery', 'Romance', 
                'Thriller', 'Biography', 'History', 'Science', 'Technology',
                'Business', 'Health', 'Travel', 'Cooking', 'Art'
            ]
        })
        .config(['$httpProvider', function($httpProvider) {
            // Configure HTTP interceptors
            $httpProvider.interceptors.push('httpInterceptor');
        }])
        .factory('httpInterceptor', ['$q', function($q) {
            return {
                request: function(config) {
                    // Add loading indicator
                    if (config.url.indexOf('googleapis.com') !== -1) {
                        console.log('Making API request to:', config.url);
                    }
                    return config;
                },
                requestError: function(rejection) {
                    console.error('Request error:', rejection);
                    return $q.reject(rejection);
                },
                response: function(response) {
                    // Handle successful responses
                    return response;
                },
                responseError: function(rejection) {
                    console.error('Response error:', rejection);
                    if (rejection.status === 429) {
                        console.warn('API rate limit exceeded');
                    }
                    return $q.reject(rejection);
                }
            };
        }]);

})();