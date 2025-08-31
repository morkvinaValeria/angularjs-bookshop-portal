(function() {
    'use strict';

    angular.module('bookshopApp')
        .factory('BookService', ['$http', '$q', function($http, $q) {
            
            var BASE_URL = 'https://www.googleapis.com/books/v1/volumes';
            
            var service = {
                searchBooks: searchBooks,
                getBookById: getBookById,
                getBooksByCategory: getBooksByCategory
            };

            return service;

            function searchBooks(query, startIndex, maxResults) {
                if (!query) {
                    return $q.reject('Search query is required');
                }

                var params = {
                    q: query,
                    startIndex: startIndex || 0,
                    maxResults: maxResults || 20,
                    printType: 'books'
                };

                return $http.get(BASE_URL, { params: params })
                    .then(function(response) {
                        return {
                            books: response.data.items || [],
                            totalItems: response.data.totalItems || 0
                        };
                    })
                    .catch(function(error) {
                        console.error('Error searching books:', error);
                        return $q.reject('Failed to search books');
                    });
            }

            function getBookById(bookId) {
                if (!bookId) {
                    return $q.reject('Book ID is required');
                }

                return $http.get(BASE_URL + '/' + bookId)
                    .then(function(response) {
                        return response.data;
                    })
                    .catch(function(error) {
                        console.error('Error fetching book details:', error);
                        return $q.reject('Failed to fetch book details');
                    });
            }

            function getBooksByCategory(category, maxResults) {
                var query = 'subject:' + category;
                return searchBooks(query, 0, maxResults || 10);
            }

        }]);

})();