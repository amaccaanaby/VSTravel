document.addEventListener('DOMContentLoaded', function () {
    const destinations = [
        {
            name: "Turkey",
            image: "Assets/destinasi1.avif",
            description: "Explore the rich history and stunning landscapes of Turkey, from the hot air balloons of Cappadocia to the beaches of Antalya."
        },
        {
            name: "Sydney",
            image: "Assets/destinasi2.avif",
            description: "Discover the iconic Sydney Opera House, beautiful beaches, and vibrant culture of Australia's most famous city."
        },
        {
            name: "Mecca",
            image: "Assets/destinasi3.avif",
            description: "The holiest city in Islam, Mecca is a spiritual destination for millions of pilgrims each year."
        }
    ];

    
    const container = document.getElementById('destinationsContainer');

    destinations.forEach(destination => {
        const destinationElement = document.createElement('div');
        destinationElement.className = 'destination';
        destinationElement.innerHTML = `
                    <img src="${destination.image}" alt="${destination.name}">
                    <h3>${destination.name}</h3>
                    <p>${destination.description}</p>
                `;
        container.appendChild(destinationElement);
    });

    document.getElementById('travelNowBtn').addEventListener('click', function (e) {
        e.preventDefault();
        alert('Thank you for choosing VSTravel! Our travel consultant will contact you soon.');

    });
});    

document.addEventListener('DOMContentLoaded', function() {
            const testimonials = [
                {
                    content: "VSTravel made our honeymoon unforgettable! Everything was perfectly arranged and we got upgrades at several hotels. Will definitely use them again!",
                    author: "Sarah & Michael",
                    location: "New York, USA",
                    avatar: "Assets/testi1.jpg",
                    rating: 5
                },
                {
                    content: "As a solo traveler, safety is my top priority. VSTravel's local guides were professional and made me feel secure throughout my Southeast Asia trip.",
                    author: "James Wilson",
                    location: "London, UK",
                    avatar: "Assets/testi2.jpg",
                    rating: 4
                },
                {
                    content: "The family package to Japan was worth every penny! Kids had so much fun and we didn't have to worry about anything. 10/10 would recommend!",
                    author: "The Chen Family",
                    location: "Singapore",
                    avatar: "Assets/testi3.jpg",
                    rating: 5
                },
                {
                    content: "I've used many travel agencies, but VSTravel's attention to detail is unmatched. They even remembered my dietary preferences!",
                    author: "Maria Garcia",
                    location: "Barcelona, Spain",
                    avatar: "Assets/testi4.jpg",
                    rating: 5
                }
            ];
            const testimonialsContainer = document.getElementById('testimonialsContainer');
            
            testimonials.forEach(testimonial => {
                const testimonialElement = document.createElement('div');
                testimonialElement.className = 'testimonial';
                testimonialElement.innerHTML = `
                    <div class="testimonial-content">"${testimonial.content}"</div>
                    <div class="testimonial-author">
                        <img src="${testimonial.avatar}" alt="${testimonial.author}" class="author-avatar">
                        <div class="author-info">
                            <h4>${testimonial.author}</h4>
                            <p>${testimonial.location}</p>
                            <div class="rating">${'★'.repeat(testimonial.rating)}${'☆'.repeat(5 - testimonial.rating)}</div>
                        </div>
                    </div>
                `;
                testimonialsContainer.appendChild(testimonialElement);
            });
        });