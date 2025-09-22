import { Card } from "./ui/card";
import { GraduationCap, Award, Clock, Heart } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export default function AboutSection() {
  const qualifications = [
    {
      icon: GraduationCap,
      title: "Formação",
      description: "Graduação em Odontologia pela USP e especialização em Ortodontia pela UNIFESP"
    },
    {
      icon: Award,
      title: "Certificações",
      description: "Membro ativo da SBO, ABOR e certificação internacional em sistemas ortodônticos"
    },
    {
      icon: Clock,
      title: "Experiência",
      description: "Mais de 15 anos dedicados exclusivamente à ortodontia e harmonização facial"
    },
    {
      icon: Heart,
      title: "Missão",
      description: "Proporcionar sorrisos harmoniosos respeitando a individualidade de cada paciente"
    }
  ];

  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-4xl text-gray-900">
                Dra. Ana Carolina Silva
              </h2>
              <h3 className="text-xl text-gray-600">
                Especialista em Ortodontia & Harmonização Facial
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                Com uma abordagem que combina excelência técnica e cuidado humanizado, 
                dedico-me a criar sorrisos únicos que refletem a personalidade de cada 
                paciente. Meu consultório, localizado em um trade center de prestígio, 
                oferece todo o conforto e tecnologia necessários para um tratamento de excelência.
              </p>
            </div>

            <div className="space-y-6">
              <h4 className="text-lg text-gray-900">Por que escolher nossa clínica?</h4>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-2 h-2 bg-gray-900 rounded-full mt-2"></div>
                  <span className="text-gray-600">Atendimento personalizado e exclusivo</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-2 h-2 bg-gray-900 rounded-full mt-2"></div>
                  <span className="text-gray-600">Tecnologia de ponta em diagnóstico e tratamento</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-2 h-2 bg-gray-900 rounded-full mt-2"></div>
                  <span className="text-gray-600">Ambiente sofisticado e acolhedor</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-2 h-2 bg-gray-900 rounded-full mt-2"></div>
                  <span className="text-gray-600">Resultados que superam expectativas</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="space-y-8">
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1675526607070-f5cbd71dde92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBmZW1hbGUlMjBkZW50aXN0JTIwc21pbGluZ3xlbnwxfHx8fDE3NTg0OTI0Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Dra. Ana Carolina Silva"
                className="w-full h-[400px] object-cover rounded-2xl shadow-xl"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              {qualifications.map((item, index) => (
                <Card key={index} className="p-4 border-gray-100 hover:shadow-md transition-shadow">
                  <div className="space-y-3">
                    <div className="bg-gray-100 rounded-lg w-12 h-12 flex items-center justify-center">
                      <item.icon className="h-6 w-6 text-gray-700" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{item.title}</h4>
                      <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}