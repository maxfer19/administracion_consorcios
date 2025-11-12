'use client';

import Link from 'next/link';
import { FaBuilding, FaUsers, FaChartLine, FaShieldAlt } from 'react-icons/fa';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="container-custom py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Komunidad
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Sistema integral de gestión de consorcios
            </p>
            <p className="text-lg mb-10 text-primary-50">
              Simplifica la administración de tu consorcio con nuestra plataforma todo-en-uno.
              Gestiona expensas, comunicaciones, amenities y mucho más.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/login" className="btn bg-white text-primary-600 hover:bg-primary-50 px-8 py-3 text-lg">
                Iniciar Sesión
              </Link>
              <Link href="/register" className="btn border-2 border-white text-white hover:bg-white hover:text-primary-600 px-8 py-3 text-lg">
                Registrarse
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-4">
            ¿Por qué elegir Komunidad?
          </h2>
          <p className="text-xl text-gray-600 text-center mb-16 max-w-2xl mx-auto">
            Una solución completa diseñada para simplificar la gestión de consorcios
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <BenefitCard
              icon={<FaBuilding className="w-12 h-12 text-primary-600" />}
              title="Para Administradores"
              description="Gestiona múltiples consorcios desde un único panel. Liquidación de expensas, cobranzas y reportes financieros."
            />
            <BenefitCard
              icon={<FaUsers className="w-12 h-12 text-primary-600" />}
              title="Para Propietarios"
              description="Consulta tus expensas, participa en votaciones, reserva amenities y mantente informado de todo."
            />
            <BenefitCard
              icon={<FaChartLine className="w-12 h-12 text-primary-600" />}
              title="Para Inquilinos"
              description="Accede a información relevante del edificio, reporta problemas y mantente al día con los avisos."
            />
            <BenefitCard
              icon={<FaShieldAlt className="w-12 h-12 text-primary-600" />}
              title="Para Proveedores"
              description="Gestiona presupuestos, órdenes de trabajo y mantén un registro profesional de tus servicios."
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-16">
            Funcionalidades Principales
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              title="Gestión Financiera"
              items={[
                'Liquidación automática de expensas',
                'Control de cobranzas',
                'Gestión de morosos',
                'Reportes contables'
              ]}
            />
            <FeatureCard
              title="Comunicación"
              items={[
                'Avisos generales',
                'Mensajes directos',
                'Votaciones online',
                'Notificaciones en tiempo real'
              ]}
            />
            <FeatureCard
              title="Documentación"
              items={[
                'Almacenamiento seguro',
                'Actas de asamblea',
                'Reglamentos',
                'Contratos y seguros'
              ]}
            />
            <FeatureCard
              title="Amenities"
              items={[
                'Sistema de reservas',
                'Calendario integrado',
                'Gestión de disponibilidad',
                'Reglamentos de uso'
              ]}
            />
            <FeatureCard
              title="Proveedores"
              items={[
                'Directorio de servicios',
                'Gestión de presupuestos',
                'Órdenes de trabajo',
                'Evaluación de servicios'
              ]}
            />
            <FeatureCard
              title="Seguridad"
              items={[
                'Autenticación segura',
                'Control de accesos',
                'Auditoría completa',
                'Respaldo de datos'
              ]}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-6">
            ¿Listo para simplificar la gestión de tu consorcio?
          </h2>
          <p className="text-xl mb-10 text-primary-100">
            Comienza hoy mismo y descubre cómo Komunidad puede transformar la administración de tu edificio
          </p>
          <Link href="/register" className="btn bg-white text-primary-600 hover:bg-primary-50 px-8 py-3 text-lg">
            Solicitar Demo Gratuita
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-white text-lg font-bold mb-4">Komunidad</h3>
              <p className="text-sm">
                Sistema integral de gestión de consorcios para administradores, propietarios, inquilinos y proveedores.
              </p>
            </div>
            <div>
              <h3 className="text-white text-lg font-bold mb-4">Enlaces</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/about" className="hover:text-white">Nosotros</Link></li>
                <li><Link href="/features" className="hover:text-white">Funcionalidades</Link></li>
                <li><Link href="/pricing" className="hover:text-white">Precios</Link></li>
                <li><Link href="/contact" className="hover:text-white">Contacto</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white text-lg font-bold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/terms" className="hover:text-white">Términos y Condiciones</Link></li>
                <li><Link href="/privacy" className="hover:text-white">Política de Privacidad</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-sm">
            <p>&copy; {new Date().getFullYear()} Komunidad. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}

function BenefitCard({ icon, title, description }) {
  return (
    <div className="card text-center">
      <div className="flex justify-center mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

function FeatureCard({ title, items }) {
  return (
    <div className="card">
      <h3 className="text-xl font-bold mb-4 text-primary-600">{title}</h3>
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li key={index} className="flex items-start">
            <span className="text-green-500 mr-2">✓</span>
            <span className="text-gray-700">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
