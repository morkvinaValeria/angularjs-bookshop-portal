(function() {
    'use strict';

    angular.module('bookshopApp')
        .directive('starRating', starRating);

    function starRating() {
        return {
            restrict: 'E',
            scope: {
                rating: '=',
                maxStars: '=?',
                readonly: '=?'
            },
            template: [
                '<div class="star-rating">',
                    '<i class="fas fa-star" ',
                       'ng-repeat="star in stars track by $index" ',
                       'ng-class="{\'text-warning\': star.filled, \'text-muted\': !star.filled}" ',
                       'ng-click="!readonly && setRating($index + 1)">',
                    '</i>',
                    '<span class="rating-value ml-2" ng-if="rating">{{rating}}/{{maxStars}}</span>',
                '</div>'
            ].join(''),
            link: function(scope, element, attrs) {
                // Set defaults
                scope.maxStars = scope.maxStars || 5;
                scope.readonly = scope.readonly !== undefined ? scope.readonly : true;
                scope.stars = [];

                // Initialize stars array
                function initStars() {
                    scope.stars = [];
                    for (var i = 0; i < scope.maxStars; i++) {
                        scope.stars.push({
                            filled: i < Math.floor(scope.rating || 0)
                        });
                    }
                }

                // Set rating (for interactive stars)
                scope.setRating = function(rating) {
                    if (!scope.readonly) {
                        scope.rating = rating;
                        initStars();
                    }
                };

                // Watch for rating changes
                scope.$watch('rating', function(newRating) {
                    initStars();
                });

                // Initialize
                initStars();
            }
        };
    }

})();