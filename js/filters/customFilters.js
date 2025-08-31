(function() {
    'use strict';

    angular.module('bookshopApp')
        .filter('truncate', truncateFilter)
        .filter('capitalize', capitalizeFilter)
        .filter('bookPrice', bookPriceFilter);

    function truncateFilter() {
        return function(text, length, suffix) {
            if (!text) return '';
            
            length = length || 100;
            suffix = suffix !== undefined ? suffix : '...';
            
            if (text.length <= length) {
                return text;
            }
            
            return text.substring(0, length).trim() + suffix;
        };
    }

    function capitalizeFilter() {
        return function(text) {
            if (!text) return '';
            return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
        };
    }

    function bookPriceFilter() {
        return function(book) {
            if (!book || !book.saleInfo) return 'Price not available';
            
            if (book.saleInfo.saleability === 'FREE') {
                return 'Free';
            }
            
            if (book.saleInfo.listPrice) {
                return book.saleInfo.listPrice.amount + ' ' + book.saleInfo.listPrice.currencyCode;
            }
            
            return 'Price not available';
        };
    }

})();