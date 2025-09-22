"use client";

import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Smile, Zap, Shield, Star, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export default function ServicesSection() {
  const services = [
    {
      icon: Smile,
      title: "Aparelhos Fixos Estéticos",
      description: "Brackets cerâmicos e de safira para um tratamento discreto e eficaz",
      features: ["Material de alta qualidade", "Resultado mais rápido", "Conforto superior"],
      price: "A partir de R$ 3.500"
    },
    {
      icon: Zap,
      title: "Alinhadores Invisíveis",
      description: "Tecnologia Invisalign para correção ortodôntica praticamente imperceptível",
      features: ["100% removível", "Higienização facilitada", "Maior liberdade alimentar"],
      price: "A partir de R$ 8.500"
    },
    {
      icon: Shield,
      title: "Ortodontia Lingual",
      description: "Aparelhos fixados na parte interna dos dentes, totalmente invisíveis",
      features: ["Completamente invisível", "Técnica especializada", "Resultados precisos"],
      price: "A partir de R$ 12.000"
    },
    {
      icon: Star,
      title: "Harmonização Facial",
      description: "Procedimentos complementares para equilibrar proporções faciais",
      features: ["Botox terapêutico", "Preenchimento labial", "Bichectomia"],
      price: "Consulte valores"
    }
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contato');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="servicos" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl text-gray-900">
            Tratamentos Especializados
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Oferecemos as mais modernas técnicas ortodônticas, sempre priorizando 
            sua comodidade e os melhores resultados estéticos e funcionais.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {services.map((service, index) => (
            <Card key={index} className="p-6 bg-white border-gray-100 hover:shadow-lg transition-all duration-300 group">
              <div className="space-y-6">
                <div className="bg-gray-100 rounded-xl w-16 h-16 flex items-center justify-center group-hover:bg-gray-900 transition-colors">
                  <service.icon className="h-8 w-8 text-gray-700 group-hover:text-white transition-colors" />
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-lg text-gray-900">{service.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{service.description}</p>
                </div>

                <div className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-green-600 rounded-full"></div>
                      <span className="text-sm text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <p className="text-sm text-gray-900 mb-4">{service.price}</p>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={scrollToContact}
                    className="w-full group-hover:bg-gray-900 group-hover:text-white transition-colors"
                  >
                    Saber mais
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl text-gray-900">
              Tecnologia de Ponta para Resultados Excepcionais
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Nosso consultório é equipado com a mais moderna tecnologia em ortodontia, 
              incluindo escaneamento intraoral 3D, radiografia digital e software de 
              planejamento avançado. Isso nos permite oferecer diagnósticos mais precisos 
              e tratamentos mais eficientes.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-gray-900 rounded-full"></div>
                <span className="text-gray-700">Scanner intraoral iTero para moldagem digital</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-gray-900 rounded-full"></div>
                <span className="text-gray-700">Radiografia digital de baixa radiação</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-gray-900 rounded-full"></div>
                <span className="text-gray-700">Software ClinCheck para simulação 3D</span>
              </div>
            </div>
            <Button onClick={scrollToContact} className="bg-gray-900 hover:bg-gray-800">
              Agendar Avaliação
            </Button>
          </div>

          <div className="relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1598256989809-394fa4f6cd26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW50YWwlMjBicmFjZXMlMjBvcnRob2RvbnRpY3MlMjB0cmVhdG1lbnR8ZW58MXx8fHwxNzU4NDkyNDc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Tratamento ortodôntico"
              className="w-full h-[400px] object-cover rounded-2xl shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}