import Container from '../components/common/Container';
import ContactForm from '../components/contact/ContactForm';

const ContactPage = () => {
  return (
    <div className="py-12">
      <Container>
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Contáctanos</h1>
            <p className="text-gray-600 text-lg">
              ¿Tienes preguntas sobre nuestros lotes? ¡Escríbenos!
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-8">
            <ContactForm />
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-800 mb-1">Dirección</h3>
              <p className="text-gray-600 text-sm">Veracruz, México</p>
            </div>

            <div>
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.397 1.032a1 1 0 00-.627 1.122l.376 3.508c.19.917.88 1.628 1.782 1.82h1.344c.902 0 1.592-.903 1.782-1.82l.376-3.508a1 1 0 00-.627-1.122l-2.397-1.032a1 1 0 01-.502-1.21l1.498-4.493a1 1 0 01.948-.684H15a2 2 0 012 2v11a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-800 mb-1">Teléfono</h3>
              <p className="text-gray-600 text-sm">(228) 123-4567</p>
            </div>

            <div>
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-800 mb-1">Email</h3>
              <p className="text-gray-600 text-sm">info@ventalotes.com</p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ContactPage;