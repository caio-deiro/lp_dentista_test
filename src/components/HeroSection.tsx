"use client";

import { Button } from "./ui/button";
import { CheckCircle, Award, Users, Calendar } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export default function HeroSection() {
  const scrollToContact = () => {
    const element = document.getElementById('contato');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="inicio" className="pt-20 pb-16 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-5xl leading-tight text-gray-900">
                Transforme seu sorriso com a
                <span className="block text-gray-700">ortodontia de excelência</span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                Especialista em ortodontia com mais de 15 anos de experiência, 
                oferecendo tratamentos personalizados em um ambiente sofisticado 
                no coração do trade center.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <div className="flex-shrink-0">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                </div>
                <span className="text-sm text-gray-700">Tecnologia avançada</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="flex-shrink-0">
                  <Award className="h-5 w-5 text-green-600" />
                </div>
                <span className="text-sm text-gray-700">Certificação internacional</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="flex-shrink-0">
                  <Users className="h-5 w-5 text-green-600" />
                </div>
                <span className="text-sm text-gray-700">+2000 sorrisos transformados</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="flex-shrink-0">
                  <Calendar className="h-5 w-5 text-green-600" />
                </div>
                <span className="text-sm text-gray-700">Horários flexíveis</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                onClick={scrollToContact}
                className="bg-gray-900 hover:bg-gray-800 px-8"
              >
                Agendar Avaliação Gratuita
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => document.getElementById('sobre')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8"
              >
                Conhecer a Dra. Ana
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkZW50YWwlMjBvZmZpY2UlMjBvcnRob2RvbnRpc3R8ZW58MXx8fHwxNzU4NDkyNDc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Consultório moderno de ortodontia"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-6 max-w-sm">
              <div className="flex items-center space-x-4">
                <div className="bg-green-100 rounded-full p-3">
                  <Award className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Excelência Reconhecida</h3>
                  <p className="text-sm text-gray-600">Membro da SBO e ABOR</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}