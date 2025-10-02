const { createApp, ref, onMounted } = Vue;

createApp({
    setup() {
        const currentSection = ref('inicio');
        const loading = ref(false);
        const selectedRoom = ref({});

        const rooms = ref([
            {
                id: 1,
                name: 'Habitación Simple',
                price: '50bs/noche',
                description: 'Cómoda habitación individual con todas las comodidades básicas para una estancia agradable.',
                image: 'simple.jfif',
                icon: 'fas fa-user',
                features: ['Cama individual', 'Baño privado', 'TV', 'Wi-Fi gratuito']
            },
            {
                id: 2,
                name: 'Habitación Doble',
                price: '70bs/noche',
                description: 'Amplia habitación para dos personas con espacio adicional y comodidades mejoradas.',
                image: 'doble.jfif',
                icon: 'fas fa-users',
                features: ['Dos camas individuales', 'Baño privado', 'TV por cable', 'Wi-Fi']
            },
            {
                id: 3,
                name: 'Habitación Matrimonial',
                price: '80bs/noche',
                description: 'Acogedora habitación con una cama amplia size ideal para parejas, con ambiente romántico.',
                image: 'matri.jfif',
                icon: 'fas fa-heart',
                features: ['Cama Amplia', 'Baño con ducha', 'TV pantalla plana', 'Wi-Fi', 'TV por cable']
            },
            {
                id: 4,
                name: 'Suite',
                price: '120bs/noche',
                description: 'Lujosa suite con unas camas separadas y amenities premium para una experiencia exclusiva.',
                image: 'suit.jfif',
                icon: 'fas fa-crown',
                features: ['Camas separadas', 'Baño de lujo', 'TV Smart', 'Wi-Fi alta velocidad','Terraza privada', 'Vista privilegiada']
            }
        ]);
        
        const services = ref([
            {
                id: 1,
                name: 'Limpieza Diaria',
                description: 'Servicio de limpieza profesional todos los días para mantener tu espacio impecable y sanitizado.',
                icon: 'fas fa-broom'
            },
            {
                id: 2,
                name: 'Wi-Fi Gratuito',
                description: 'Conexión a internet de alta velocidad disponible en todas las áreas de la residencial las 24 horas.',
                icon: 'fas fa-wifi'
            },
            {
                id: 3,
                name: 'Ducha Caliente',
                description: 'Agua caliente las 24 horas del día en todas nuestras habitaciones con excelente presión.',
                icon: 'fas fa-shower'
            },
            {
                id: 4,
                name: 'Recepción 24/7',
                description: 'Atención personalizada disponible las 24 horas del día, los 7 días de la semana.',
                icon: 'fas fa-user-clock'
            },
            {
                id: 5,
                name: 'TV Cable',
                description: 'Televisión por cable con una amplia variedad de canales nacionales e internacionales en HD.',
                icon: 'fas fa-tv'
            }
        ]);
        
        const gallery = ref([
            {
                url: 'recepcion.jpeg',
                alt: 'Recepción',
                title: 'Recepción Principal'
            },
            {
                url: 'puerta.jpeg',
                alt: 'Puerta',
                title: 'Puerta Exterior'
            },
            {
                url: 'gradas.jpeg',
                alt: 'Gradas',
                title: 'Gradas'
            },
           
            {
                url: 'resi.jpeg',
                alt: 'Exterior',
                title: 'Vista Exterior'
            }
        ]);
        
        const contactForm = ref({
            name: '',
            email: '',
            subject: '',
            message: ''
        });
        
        const changeSection = (section) => {
            currentSection.value = section;
            window.scrollTo(0, 0);
        };
        
        const openModal = (room) => {
            selectedRoom.value = room;
            const modal = new bootstrap.Modal(document.getElementById('roomModal'));
            modal.show();
        };
        
        const reserveRoom = (room) => {
            alert(`¡Gracias por tu interés en reservar la ${room.name}! Nos contactaremos contigo pronto para confirmar tu reserva.`);
            const modal = bootstrap.Modal.getInstance(document.getElementById('roomModal'));
            modal.hide();
        };
        
        const submitForm = () => {
            loading.value = true;
            
            setTimeout(() => {
                alert('¡Mensaje enviado con éxito! Te contactaremos en la brevedad posible.');
                
                contactForm.value = {
                    name: '',
                    email: '',
                    subject: '',
                    message: ''
                };
                
                loading.value = false;
            }, 1500);
        };
        
        onMounted(() => {
            console.log('Residencial Plaza - Aplicación Vue inicializada con Font Awesome');
        });
        
        return {
            currentSection,
            loading,
            selectedRoom,
            rooms,
            services,
            gallery,
            contactForm,
            changeSection,
            openModal,
            reserveRoom,
            submitForm
        };
    }
}).mount('#app');