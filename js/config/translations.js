angular.module('bookshopApp')
    .config(['$translateProvider', function($translateProvider) {
        
        // English translations
        $translateProvider.translations('en', {
            // Navigation
            'NAV.HOME': 'Home',
            'NAV.WISHLIST': 'Wishlist',
            'NAV.CONTACT': 'Contact',
            'NAV.LANGUAGE': 'Language',
            
            // Home Page
            'HOME.TITLE': 'Welcome to Bookshop Portal',
            'HOME.SEARCH_PLACEHOLDER': 'Search for books by title, author, or keyword...',
            'HOME.SEARCH_BUTTON': 'Search',
            'HOME.SEARCHING': 'Searching...',
            'HOME.CLEAR_SEARCH': 'Clear Search',
            'HOME.FEATURED_BOOKS': 'Featured Books',
            'HOME.NO_RESULTS': 'No books found for your search.',
            'HOME.BROWSE_CATEGORIES': 'Browse Categories',
            
            // Book Details
            'BOOK.ADD_TO_WISHLIST': 'Add to Wishlist',
            'BOOK.REMOVE_FROM_WISHLIST': 'Remove from Wishlist',
            'BOOK.BUY_BOOK': 'Buy Book',
            'BOOK.PUBLISHED': 'Published',
            'BOOK.PAGES': 'Pages',
            'BOOK.LANGUAGE': 'Language',
            'BOOK.RATING': 'Rating',
            'BOOK.NO_DESCRIPTION': 'No description available.',
            
            // Wishlist
            'WISHLIST.TITLE': 'My Wishlist',
            'WISHLIST.EMPTY': 'Your wishlist is empty',
            'WISHLIST.EMPTY_DESC': 'Add some books to your wishlist to see them here.',
            'WISHLIST.REMOVE': 'Remove',
            'WISHLIST.CLEAR_ALL': 'Clear All',
            'WISHLIST.VIEW_DETAILS': 'View Details',
            
            // Contact Form
            'CONTACT.TITLE': 'Contact Us',
            'CONTACT.NAME': 'Full Name',
            'CONTACT.EMAIL': 'Email Address',
            'CONTACT.SUBJECT': 'Subject',
            'CONTACT.MESSAGE': 'Message',
            'CONTACT.TERMS': 'I agree to the Terms and Conditions',
            'CONTACT.SEND': 'Send Message',
            'CONTACT.SENDING': 'Sending...',
            'CONTACT.SUCCESS': 'Thank you! Your message has been sent successfully.',
            
            // Form Validation
            'VALIDATION.REQUIRED': 'This field is required',
            'VALIDATION.EMAIL': 'Please enter a valid email address',
            'VALIDATION.MIN_LENGTH': 'Must be at least {{min}} characters',
            'VALIDATION.MAX_LENGTH': 'Cannot exceed {{max}} characters',
            'VALIDATION.SEARCH_MIN': 'Please enter at least 2 characters to search',
            'VALIDATION.TERMS_REQUIRED': 'You must agree to the terms and conditions',
            
            // General
            'GENERAL.LOADING': 'Loading...',
            'GENERAL.ERROR': 'An error occurred',
            'GENERAL.TRY_AGAIN': 'Try Again',
            'GENERAL.CLOSE': 'Close',
            'GENERAL.YES': 'Yes',
            'GENERAL.NO': 'No',
            'GENERAL.CHARACTERS': 'characters',
            
            // Categories
            'CATEGORY.FICTION': 'Fiction',
            'CATEGORY.NON_FICTION': 'Non-Fiction',
            'CATEGORY.SCIENCE': 'Science',
            'CATEGORY.TECHNOLOGY': 'Technology',
            'CATEGORY.HISTORY': 'History',
            'CATEGORY.BIOGRAPHY': 'Biography',
            'CATEGORY.BUSINESS': 'Business',
            'CATEGORY.SELF_HELP': 'Self Help'
        });
        
        // Spanish translations
        $translateProvider.translations('es', {
            // Navigation
            'NAV.HOME': 'Inicio',
            'NAV.WISHLIST': 'Lista de Deseos',
            'NAV.CONTACT': 'Contacto',
            'NAV.LANGUAGE': 'Idioma',
            
            // Home Page
            'HOME.TITLE': 'Bienvenido al Portal de Libros',
            'HOME.SEARCH_PLACEHOLDER': 'Buscar libros por título, autor o palabra clave...',
            'HOME.SEARCH_BUTTON': 'Buscar',
            'HOME.SEARCHING': 'Buscando...',
            'HOME.CLEAR_SEARCH': 'Limpiar Búsqueda',
            'HOME.FEATURED_BOOKS': 'Libros Destacados',
            'HOME.NO_RESULTS': 'No se encontraron libros para tu búsqueda.',
            'HOME.BROWSE_CATEGORIES': 'Explorar Categorías',
            
            // Book Details
            'BOOK.ADD_TO_WISHLIST': 'Agregar a Lista de Deseos',
            'BOOK.REMOVE_FROM_WISHLIST': 'Quitar de Lista de Deseos',
            'BOOK.BUY_BOOK': 'Comprar Libro',
            'BOOK.PUBLISHED': 'Publicado',
            'BOOK.PAGES': 'Páginas',
            'BOOK.LANGUAGE': 'Idioma',
            'BOOK.RATING': 'Calificación',
            'BOOK.NO_DESCRIPTION': 'No hay descripción disponible.',
            
            // Wishlist
            'WISHLIST.TITLE': 'Mi Lista de Deseos',
            'WISHLIST.EMPTY': 'Tu lista de deseos está vacía',
            'WISHLIST.EMPTY_DESC': 'Agrega algunos libros a tu lista de deseos para verlos aquí.',
            'WISHLIST.REMOVE': 'Quitar',
            'WISHLIST.CLEAR_ALL': 'Limpiar Todo',
            'WISHLIST.VIEW_DETAILS': 'Ver Detalles',
            
            // Contact Form
            'CONTACT.TITLE': 'Contáctanos',
            'CONTACT.NAME': 'Nombre Completo',
            'CONTACT.EMAIL': 'Dirección de Email',
            'CONTACT.SUBJECT': 'Asunto',
            'CONTACT.MESSAGE': 'Mensaje',
            'CONTACT.TERMS': 'Acepto los Términos y Condiciones',
            'CONTACT.SEND': 'Enviar Mensaje',
            'CONTACT.SENDING': 'Enviando...',
            'CONTACT.SUCCESS': '¡Gracias! Tu mensaje ha sido enviado exitosamente.',
            
            // Form Validation
            'VALIDATION.REQUIRED': 'Este campo es requerido',
            'VALIDATION.EMAIL': 'Por favor ingresa una dirección de email válida',
            'VALIDATION.MIN_LENGTH': 'Debe tener al menos {{min}} caracteres',
            'VALIDATION.MAX_LENGTH': 'No puede exceder {{max}} caracteres',
            'VALIDATION.SEARCH_MIN': 'Por favor ingresa al menos 2 caracteres para buscar',
            'VALIDATION.TERMS_REQUIRED': 'Debes aceptar los términos y condiciones',
            
            // General
            'GENERAL.LOADING': 'Cargando...',
            'GENERAL.ERROR': 'Ocurrió un error',
            'GENERAL.TRY_AGAIN': 'Intentar de Nuevo',
            'GENERAL.CLOSE': 'Cerrar',
            'GENERAL.YES': 'Sí',
            'GENERAL.NO': 'No',
            'GENERAL.CHARACTERS': 'caracteres',
            
            // Categories
            'CATEGORY.FICTION': 'Ficción',
            'CATEGORY.NON_FICTION': 'No Ficción',
            'CATEGORY.SCIENCE': 'Ciencia',
            'CATEGORY.TECHNOLOGY': 'Tecnología',
            'CATEGORY.HISTORY': 'Historia',
            'CATEGORY.BIOGRAPHY': 'Biografía',
            'CATEGORY.BUSINESS': 'Negocios',
            'CATEGORY.SELF_HELP': 'Autoayuda'
        });
        
        // French translations
        $translateProvider.translations('fr', {
            // Navigation
            'NAV.HOME': 'Accueil',
            'NAV.WISHLIST': 'Liste de Souhaits',
            'NAV.CONTACT': 'Contact',
            'NAV.LANGUAGE': 'Langue',
            
            // Home Page
            'HOME.TITLE': 'Bienvenue au Portail de Livres',
            'HOME.SEARCH_PLACEHOLDER': 'Rechercher des livres par titre, auteur ou mot-clé...',
            'HOME.SEARCH_BUTTON': 'Rechercher',
            'HOME.SEARCHING': 'Recherche...',
            'HOME.CLEAR_SEARCH': 'Effacer la Recherche',
            'HOME.FEATURED_BOOKS': 'Livres en Vedette',
            'HOME.NO_RESULTS': 'Aucun livre trouvé pour votre recherche.',
            'HOME.BROWSE_CATEGORIES': 'Parcourir les Catégories',
            
            // Book Details
            'BOOK.ADD_TO_WISHLIST': 'Ajouter à la Liste de Souhaits',
            'BOOK.REMOVE_FROM_WISHLIST': 'Retirer de la Liste de Souhaits',
            'BOOK.BUY_BOOK': 'Acheter le Livre',
            'BOOK.PUBLISHED': 'Publié',
            'BOOK.PAGES': 'Pages',
            'BOOK.LANGUAGE': 'Langue',
            'BOOK.RATING': 'Note',
            'BOOK.NO_DESCRIPTION': 'Aucune description disponible.',
            
            // Wishlist
            'WISHLIST.TITLE': 'Ma Liste de Souhaits',
            'WISHLIST.EMPTY': 'Votre liste de souhaits est vide',
            'WISHLIST.EMPTY_DESC': 'Ajoutez des livres à votre liste de souhaits pour les voir ici.',
            'WISHLIST.REMOVE': 'Retirer',
            'WISHLIST.CLEAR_ALL': 'Tout Effacer',
            'WISHLIST.VIEW_DETAILS': 'Voir les Détails',
            
            // Contact Form
            'CONTACT.TITLE': 'Nous Contacter',
            'CONTACT.NAME': 'Nom Complet',
            'CONTACT.EMAIL': 'Adresse Email',
            'CONTACT.SUBJECT': 'Sujet',
            'CONTACT.MESSAGE': 'Message',
            'CONTACT.TERMS': 'J\'accepte les Termes et Conditions',
            'CONTACT.SEND': 'Envoyer le Message',
            'CONTACT.SENDING': 'Envoi...',
            'CONTACT.SUCCESS': 'Merci! Votre message a été envoyé avec succès.',
            
            // Form Validation
            'VALIDATION.REQUIRED': 'Ce champ est requis',
            'VALIDATION.EMAIL': 'Veuillez entrer une adresse email valide',
            'VALIDATION.MIN_LENGTH': 'Doit contenir au moins {{min}} caractères',
            'VALIDATION.MAX_LENGTH': 'Ne peut pas dépasser {{max}} caractères',
            'VALIDATION.SEARCH_MIN': 'Veuillez entrer au moins 2 caractères pour rechercher',
            'VALIDATION.TERMS_REQUIRED': 'Vous devez accepter les termes et conditions',
            
            // General
            'GENERAL.LOADING': 'Chargement...',
            'GENERAL.ERROR': 'Une erreur s\'est produite',
            'GENERAL.TRY_AGAIN': 'Réessayer',
            'GENERAL.CLOSE': 'Fermer',
            'GENERAL.YES': 'Oui',
            'GENERAL.NO': 'Non',
            'GENERAL.CHARACTERS': 'caractères',
            
            // Categories
            'CATEGORY.FICTION': 'Fiction',
            'CATEGORY.NON_FICTION': 'Non-Fiction',
            'CATEGORY.SCIENCE': 'Science',
            'CATEGORY.TECHNOLOGY': 'Technologie',
            'CATEGORY.HISTORY': 'Histoire',
            'CATEGORY.BIOGRAPHY': 'Biographie',
            'CATEGORY.BUSINESS': 'Affaires',
            'CATEGORY.SELF_HELP': 'Développement Personnel'
        });
        
        // Set default language
        $translateProvider.preferredLanguage('en');
        $translateProvider.fallbackLanguage('en');
        
        // Enable escaping of HTML
        $translateProvider.useSanitizeValueStrategy('escape');
    }])
    
    .controller('LanguageController', ['$translate', '$scope', function($translate, $scope) {
        var vm = this;
        
        vm.currentLanguage = $translate.use() || 'en';
        vm.availableLanguages = [
            { key: 'en', name: 'English', flag: '🇺🇸' },
            { key: 'es', name: 'Español', flag: '🇪🇸' },
            { key: 'fr', name: 'Français', flag: '🇫🇷' }
        ];
        
        vm.changeLanguage = function(langKey) {
            $translate.use(langKey);
            vm.currentLanguage = langKey;
            
            // Save language preference
            if (typeof(Storage) !== "undefined") {
                localStorage.setItem('preferredLanguage', langKey);
            }
        };
        
        // Load saved language preference
        function init() {
            if (typeof(Storage) !== "undefined") {
                var savedLang = localStorage.getItem('preferredLanguage');
                if (savedLang && savedLang !== vm.currentLanguage) {
                    vm.changeLanguage(savedLang);
                }
            }
        }
        
        init();
    }]);