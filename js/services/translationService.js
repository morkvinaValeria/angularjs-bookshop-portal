angular.module('bookshopApp')
    .service('TranslationService', ['$rootScope', function($rootScope) {
        var vm = this;
        
        vm.currentLanguage = 'en';
        
        vm.translations = {
            en: {
                'NAV.HOME': 'Home',
                'NAV.WISHLIST': 'Wishlist',
                'NAV.CONTACT': 'Contact',
                'NAV.LANGUAGE': 'Language',
                'HOME.TITLE': 'Welcome to Bookshop Portal',
                'HOME.SEARCH_PLACEHOLDER': 'Search for books by title, author, or keyword...',
                'HOME.SEARCH_BUTTON': 'Search',
                'HOME.SEARCHING': 'Searching...',
                'HOME.CLEAR_SEARCH': 'Clear Search',
                'HOME.FEATURED_BOOKS': 'Featured Books',
                'HOME.BROWSE_BY_CATEGORY': 'Browse by Category',
                'HOME.SEARCH_REQUIRED': 'Please enter a search term',
                'HOME.SEARCH_MINLENGTH': 'Search term must be at least 2 characters',
                'HOME.SEARCH_MAXLENGTH': 'Search term cannot exceed 100 characters',
                'LOADING.BOOKS': 'Loading books...',
                'LOAD_MORE': 'Load More Books',
                'NO_RESULTS.TITLE': 'No books found',
                'NO_RESULTS.MESSAGE': 'Try adjusting your search terms or browse by category.',
                'CATEGORY.FICTION': 'Fiction',
                'CATEGORY.SCIENCE': 'Science',
                'CATEGORY.BIOGRAPHY': 'Biography',
                'CATEGORY.HISTORY': 'History',
                'CATEGORY.TECHNOLOGY': 'Technology',
                'CATEGORY.BUSINESS': 'Business',
                'CATEGORY.HEALTH': 'Health',
                'CATEGORY.TRAVEL': 'Travel',
                'CATEGORY.COOKING': 'Cooking',
                'CATEGORY.ART': 'Art',
                'CONTACT.TITLE': 'Contact Us',
                'CONTACT.NAME': 'Full Name',
                'CONTACT.EMAIL': 'Email Address',
                'CONTACT.SUBJECT': 'Subject',
                'CONTACT.MESSAGE': 'Message',
                'CONTACT.SEND': 'Send Message',
                'CONTACT.SENDING': 'Sending...',
                'CONTACT.SUCCESS': 'Thank you! Your message has been sent successfully.',
                'WISHLIST.TITLE': 'My Wishlist',
                'WISHLIST.EMPTY': 'Your wishlist is empty',
                'BOOK.ADD_TO_WISHLIST': 'Add to Wishlist',
                'BOOK.REMOVE_FROM_WISHLIST': 'Remove from Wishlist'
                ,
                'BOOK.AUTHORS': 'Author(s)'
                , 'BOOK.PUBLISHED': 'Published'
                , 'BOOK.PUBLISHER': 'Publisher'
                , 'BOOK.PAGES': 'Pages'
                , 'BOOK.LANGUAGE': 'Language'
                , 'BOOK.CATEGORIES': 'Categories'
            },
            es: {
                'NAV.HOME': 'Inicio',
                'NAV.WISHLIST': 'Lista de Deseos',
                'NAV.CONTACT': 'Contacto',
                'NAV.LANGUAGE': 'Idioma',
                'HOME.TITLE': 'Bienvenido al Portal de Libros',
                'HOME.SEARCH_PLACEHOLDER': 'Buscar libros por título, autor o palabra clave...',
                'HOME.SEARCH_BUTTON': 'Buscar',
                'HOME.SEARCHING': 'Buscando...',
                'HOME.CLEAR_SEARCH': 'Limpiar Búsqueda',
                'HOME.FEATURED_BOOKS': 'Libros Destacados',
                'HOME.BROWSE_BY_CATEGORY': 'Explorar por Categoría',
                'HOME.SEARCH_REQUIRED': 'Por favor ingrese un término de búsqueda',
                'HOME.SEARCH_MINLENGTH': 'El término de búsqueda debe tener al menos 2 caracteres',
                'HOME.SEARCH_MAXLENGTH': 'El término de búsqueda no puede exceder 100 caracteres',
                'LOADING.BOOKS': 'Cargando libros...',
                'LOAD_MORE': 'Cargar más libros',
                'NO_RESULTS.TITLE': 'No se encontraron libros',
                'NO_RESULTS.MESSAGE': 'Intenta ajustar tus términos de búsqueda o explora por categoría.',
                'CATEGORY.FICTION': 'Ficción',
                'CATEGORY.SCIENCE': 'Ciencia',
                'CATEGORY.BIOGRAPHY': 'Biografía',
                'CATEGORY.HISTORY': 'Historia',
                'CATEGORY.TECHNOLOGY': 'Tecnología',
                'CATEGORY.BUSINESS': 'Negocios',
                'CATEGORY.HEALTH': 'Salud',
                'CATEGORY.TRAVEL': 'Viajar',
                'CATEGORY.COOKING': 'Cocina',
                'CATEGORY.ART': 'Arte',
                'CONTACT.TITLE': 'Contáctanos',
                'CONTACT.NAME': 'Nombre Completo',
                'CONTACT.EMAIL': 'Dirección de Email',
                'CONTACT.SUBJECT': 'Asunto',
                'CONTACT.MESSAGE': 'Mensaje',
                'CONTACT.SEND': 'Enviar Mensaje',
                'CONTACT.SENDING': 'Enviando...',
                'CONTACT.SUCCESS': '¡Gracias! Tu mensaje ha sido enviado exitosamente.',
                'WISHLIST.TITLE': 'Mi Lista de Deseos',
                'WISHLIST.EMPTY': 'Tu lista de deseos está vacía',
                'BOOK.ADD_TO_WISHLIST': 'Agregar a Lista de Deseos',
                'BOOK.REMOVE_FROM_WISHLIST': 'Quitar de Lista de Deseos'
                ,
                'BOOK.AUTHORS': 'Autor(es)'
                , 'BOOK.PUBLISHED': 'Publicado'
                , 'BOOK.PUBLISHER': 'Editorial'
                , 'BOOK.PAGES': 'Páginas'
                , 'BOOK.LANGUAGE': 'Idioma'
                , 'BOOK.CATEGORIES': 'Categorías'
            },
            fr: {
                'NAV.HOME': 'Accueil',
                'NAV.WISHLIST': 'Liste de Souhaits',
                'NAV.CONTACT': 'Contact',
                'NAV.LANGUAGE': 'Langue',
                'HOME.TITLE': 'Bienvenue au Portail de Livres',
                'HOME.SEARCH_PLACEHOLDER': 'Rechercher des livres par titre, auteur ou mot-clé...',
                'HOME.SEARCH_BUTTON': 'Rechercher',
                'HOME.SEARCHING': 'Recherche...',
                'HOME.CLEAR_SEARCH': 'Effacer la Recherche',
                'HOME.FEATURED_BOOKS': 'Livres en Vedette',
                'HOME.BROWSE_BY_CATEGORY': 'Parcourir par catégorie',
                'HOME.SEARCH_REQUIRED': 'Veuillez entrer un terme de recherche',
                'HOME.SEARCH_MINLENGTH': 'Le terme de recherche doit comporter au moins 2 caractères',
                'HOME.SEARCH_MAXLENGTH': 'Le terme de recherche ne peut pas dépasser 100 caractères',
                'LOADING.BOOKS': 'Chargement des livres...',
                'LOAD_MORE': 'Charger plus de livres',
                'NO_RESULTS.TITLE': "Aucun livre trouvé",
                'NO_RESULTS.MESSAGE': "Essayez d'ajuster vos termes de recherche ou parcourez par catégorie.",
                'CATEGORY.FICTION': 'Fiction',
                'CATEGORY.SCIENCE': 'Science',
                'CATEGORY.BIOGRAPHY': 'Biographie',
                'CATEGORY.HISTORY': 'Histoire',
                'CATEGORY.TECHNOLOGY': 'Technologie',
                'CATEGORY.BUSINESS': 'Affaires',
                'CATEGORY.HEALTH': 'Santé',
                'CATEGORY.TRAVEL': 'Voyage',
                'CATEGORY.COOKING': 'Cuisine',
                'CATEGORY.ART': 'Art',
                'CONTACT.TITLE': 'Nous Contacter',
                'CONTACT.NAME': 'Nom Complet',
                'CONTACT.EMAIL': 'Adresse Email',
                'CONTACT.SUBJECT': 'Sujet',
                'CONTACT.MESSAGE': 'Message',
                'CONTACT.SEND': 'Envoyer le Message',
                'CONTACT.SENDING': 'Envoi...',
                'CONTACT.SUCCESS': 'Merci! Votre message a été envoyé avec succès.',
                'WISHLIST.TITLE': 'Ma Liste de Souhaits',
                'WISHLIST.EMPTY': 'Votre liste de souhaits est vide',
                'BOOK.ADD_TO_WISHLIST': 'Ajouter à la Liste de Souhaits',
                'BOOK.REMOVE_FROM_WISHLIST': 'Retirer de la Liste de Souhaits'
                ,
                'BOOK.AUTHORS': 'Auteur(s)'
                , 'BOOK.PUBLISHED': 'Publié'
                , 'BOOK.PUBLISHER': 'Éditeur'
                , 'BOOK.PAGES': 'Pages'
                , 'BOOK.LANGUAGE': 'Langue'
                , 'BOOK.CATEGORIES': 'Catégories'
            }
        };
        
        vm.translate = function(key) {
            return (vm.translations[vm.currentLanguage] && vm.translations[vm.currentLanguage][key]) || key;
        };

        // Map human-readable category names to translation keys
        vm.categoryMap = {
            'Fiction': 'CATEGORY.FICTION',
            'Science Fiction': 'CATEGORY.SCIENCE',
            'Fantasy': 'CATEGORY.FICTION',
            'Mystery': 'CATEGORY.FICTION',
            'Romance': 'CATEGORY.FICTION',
            'Thriller': 'CATEGORY.FICTION',
            'Biography': 'CATEGORY.BIOGRAPHY',
            'History': 'CATEGORY.HISTORY',
            'Science': 'CATEGORY.SCIENCE',
            'Technology': 'CATEGORY.TECHNOLOGY',
            'Business': 'CATEGORY.BUSINESS',
            'Health': 'CATEGORY.HEALTH',
            'Travel': 'CATEGORY.TRAVEL',
            'Cooking': 'CATEGORY.COOKING',
            'Art': 'CATEGORY.ART'
        };

        vm.translateCategory = function(categoryName) {
            var key = vm.categoryMap[categoryName];
            if (key) {
                return vm.translate(key);
            }
            return categoryName;
        };
        
        vm.setLanguage = function(langCode) {
            vm.currentLanguage = langCode;
            // Save to localStorage
            localStorage.setItem('preferredLanguage', langCode);
            // Notify other scopes that language changed and schedule digest
            try {
                    $rootScope.currentLanguage = langCode;
                    // Broadcast an event so controllers can react if they cache translated data
                    $rootScope.$broadcast('languageChanged', langCode);
                    $rootScope.$applyAsync(function() {
                        $rootScope.translationVersion = Date.now();
                    });
            } catch (e) {
                // ignore if already in digest
            }
        };
        
        vm.getLanguage = function() {
            return vm.currentLanguage;
        };
        
        // Initialize language from localStorage
        vm.init = function() {
            var savedLang = localStorage.getItem('preferredLanguage');
            if (savedLang && vm.translations[savedLang]) {
                vm.currentLanguage = savedLang;
            }
        };
        
        vm.init();
    }])

    .filter('translate', ['TranslationService', function(TranslationService) {
        return function(key) {
            return TranslationService.translate(key);
        };
    }])

    .filter('translateCategory', ['TranslationService', function(TranslationService) {
        return function(categoryName) {
            return TranslationService.translateCategory(categoryName);
        };
    }])
    
    .controller('LanguageController', ['TranslationService', '$scope', function(TranslationService, $scope) {
        var vm = this;
        
        vm.availableLanguages = [
            { key: 'en', name: 'English', flag: '🇺🇸' },
            { key: 'es', name: 'Español', flag: '🇪🇸' },
            { key: 'fr', name: 'Français', flag: '🇫🇷' }
        ];

        vm.getCurrentLanguage = function() {
            return TranslationService.getLanguage();
        };

        vm.getCurrentLanguageLabel = function() {
            var key = vm.getCurrentLanguage();
            var lang = vm.availableLanguages.find(function(l) { return l.key === key; });
            return lang ? (lang.flag + ' ' + lang.name) : 'Language';
        };
        
        vm.changeLanguage = function(langKey) {
            TranslationService.setLanguage(langKey);
            // trigger an Angular digest safely
            try {
                $scope.$apply();
            } catch (e) {
                // $apply will throw if already in digest; ignore
            }
        };
    }]);