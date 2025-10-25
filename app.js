// Define the main module and configure routes
var app = angular.module('myApp', ['ngRoute']);

// Configure routing
app.config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
    $routeProvider
        .when('/', {
            templateUrl: 'views/home.html',
            controller: 'HomeController'
        })
        .when('/about', {
            templateUrl: 'views/about.html',
            controller: 'AboutController'
        })
        .when('/contact', {
            templateUrl: 'views/contact.html',
            controller: 'ContactController'
        })
        .otherwise({
            redirectTo: '/'
        });
}]);

// Home Controller
app.controller('HomeController', ['$scope', function($scope) {
    $scope.title = 'Welcome to Our SPA';
    $scope.message = 'This is a simple Single Page Application built with AngularJS 1.x';
    $scope.features = [
        'Client-side routing',
        'Multiple views',
        'Data binding',
        'Modular architecture'
    ];
}]);

// About Controller
app.controller('AboutController', ['$scope', function($scope) {
    $scope.title = 'About Us';
    $scope.description = 'We are demonstrating AngularJS capabilities with this simple SPA.';
    $scope.technologies = [
        { name: 'AngularJS', version: '1.8.2', description: 'JavaScript framework' },
        { name: 'HTML5', version: '5', description: 'Markup language' },
        { name: 'CSS3', version: '3', description: 'Styling language' }
    ];
}]);

// Contact Controller
app.controller('ContactController', ['$scope', function($scope) {
    $scope.title = 'Contact Us';
    $scope.contact = {
        name: '',
        email: '',
        message: ''
    };

    $scope.submitForm = function() {
        if ($scope.contact.name && $scope.contact.email && $scope.contact.message) {
            $scope.submitted = true;
            $scope.responseMessage = 'Thank you, ' + $scope.contact.name + '! Your message has been received.';
            // Reset form
            $scope.contact = {
                name: '',
                email: '',
                message: ''
            };
        }
    };
}]);
