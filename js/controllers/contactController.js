angular.module('bookshopApp')
    .controller('ContactController', ['$timeout', function($timeout) {
        var vm = this;
        
        // Initialize contact form data
        vm.contact = {
            name: '',
            email: '',
            subject: '',
            message: '',
            agreeToTerms: false
        };
        
        vm.isSubmitting = false;
        vm.showSuccess = false;
        
        // Submit form function
        vm.submitForm = function(isValid) {
            if (isValid) {
                vm.isSubmitting = true;
                
                // Simulate API call
                $timeout(function() {
                    vm.isSubmitting = false;
                    vm.showSuccess = true;
                    
                    // Reset form after success
                    $timeout(function() {
                        vm.resetForm();
                        vm.showSuccess = false;
                    }, 3000);
                }, 2000);
            } else {
                // Mark all fields as touched to show validation errors
                markFormGroupTouched();
            }
        };
        
        // Reset form function
        vm.resetForm = function() {
            vm.contact = {
                name: '',
                email: '',
                subject: '',
                message: '',
                agreeToTerms: false
            };
        };
        
        // Helper function to mark all form fields as touched
        function markFormGroupTouched() {
            // This would normally be done through the form controller
            // but for demo purposes, we'll simulate validation feedback
            console.log('Form validation failed - please check all required fields');
        }
        
        // Custom validation functions
        vm.validateEmail = function(email) {
            var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        };
        
        vm.validateName = function(name) {
            return name && name.length >= 2 && name.length <= 50;
        };
        
        vm.validateMessage = function(message) {
            return message && message.length >= 10 && message.length <= 500;
        };
    }]);