"use client";

import { Card } from "./ui/card";
import { Star, Quote } from "lucide-react";

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Marina Santos",
      age: "32 anos",
      treatment: "Invisalign",
      rating: 5,
      text: "Sempre tive vergonha do meu sorriso, mas a Dra. Ana transformou completamente minha autoestima. O tratamento com Invisalign foi perfeito - discreto e confortável. O consultório é impecável e o atendimento excepcional.",
      result: "18 meses de tratamento"
    },
    {
      name: "Roberto Oliveira",
      age: "45 anos", 
      treatment: "Aparelho Estético",
      rating: 5,
      text: "Como executivo, precisava de um tratamento discreto. Os brackets de safira foram a solução ideal. A Dra. Ana é extremamente profissional e o resultado superou minhas expectativas. Recomendo sem hesitação.",
      result: "24 meses de tratamento"
    },
    {
      name: "Camila Rodrigues",
      age: "28 anos",
      treatment: "Ortodontia + Harmonização",
      rating: 5,
      text: "Fiz ortodontia e harmonização facial. O resultado foi incrível! A Dra. Ana tem um olhar artístico único e soube equilibrar perfeitamente meu rosto. Me sinto muito mais confiante e feliz.",
      result: "20 meses de tratamento"
    },
    {
      name: "Eduardo Almeida",
      age: "35 anos",
      treatment: "Ortodontia Lingual",
      rating: 5,
      text: "Optei pela ortodontia lingual por questões profissionais. Ninguém percebeu que eu estava usando aparelho! A técnica da Dra. Ana é impecável e o ambiente do consultório é muito sofisticado.",
      result: "30 meses de tratamento"
    }
  ];

  const stats = [
    { number: "2000+", label: "Pacientes atendidos" },
    { number: "15+", label: "Anos de experiência" },
    { number: "98%", label: "Satisfação dos pacientes" },
    { number: "4.9", label: "Avaliação média" }
  ];

  return (
    <section id="depoimentos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl text-gray-900">
            O que nossos pacientes dizem
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            A satisfação dos nossos pacientes é nossa maior conquista. 
            Veja alguns depoimentos de quem já transformou o sorriso conosco.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl lg:text-4xl text-gray-900 mb-2">{stat.number}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-8 bg-gray-50 border-0 relative">
              <div className="absolute top-6 right-6 text-gray-300">
                <Quote className="h-8 w-8" />
              </div>
              
              <div className="space-y-6">
                <div className="flex space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <p className="text-gray-700 leading-relaxed italic">
                  "{testimonial.text}"
                </p>

                <div className="border-t border-gray-200 pt-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600">{testimonial.age}</p>
                      <p className="text-sm text-gray-600">{testimonial.treatment}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">{testimonial.result}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-6">
            Quer ser o próximo a transformar seu sorriso?
          </p>
          <button 
            onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-gray-900 text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition-colors"
          >
            Agendar Minha Consulta
          </button>
        </div>
      </div>
    </section>
  );
}