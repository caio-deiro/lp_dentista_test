"use client";

import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { MapPin, Phone, Mail, Clock, Instagram, Calendar } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aqui seria integrado com o backend
    alert('Obrigado pelo contato! Entraremos em contato em breve.');
    setFormData({ name: '', email: '', phone: '', service: '', message: '' });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Localização",
      info: "Trade Center Premium, Sala 1405",
      detail: "Av. Paulista, 1000 - São Paulo, SP"
    },
    {
      icon: Phone,
      title: "Telefone",
      info: "(11) 9999-9999",
      detail: "WhatsApp disponível"
    },
    {
      icon: Mail,
      title: "E-mail",
      info: "contato@draacarolina.com.br",
      detail: "Resposta em até 24h"
    },
    {
      icon: Clock,
      title: "Horários",
      info: "Segunda a Sexta: 8h às 18h",
      detail: "Sábado: 8h às 14h"
    }
  ];

  return (
    <section id="contato" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl text-gray-900">
            Agende sua consulta
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Entre em contato conosco e dê o primeiro passo para transformar seu sorriso. 
            A avaliação inicial é gratuita e sem compromisso.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Form */}
          <Card className="p-8 bg-white border-gray-100">
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-xl text-gray-900">Solicitar Agendamento</h3>
                <p className="text-gray-600">Preencha o formulário e entraremos em contato</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm text-gray-700">Nome completo</label>
                    <Input
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Seu nome"
                      className="border-gray-200"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-gray-700">E-mail</label>
                    <Input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="seu@email.com"
                      className="border-gray-200"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm text-gray-700">Telefone/WhatsApp</label>
                    <Input
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="(11) 99999-9999"
                      className="border-gray-200"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-gray-700">Tratamento de interesse</label>
                    <Select onValueChange={(value) => setFormData({...formData, service: value})}>
                      <SelectTrigger className="border-gray-200">
                        <SelectValue placeholder="Selecione um tratamento" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="avaliacao">Avaliação Gratuita</SelectItem>
                        <SelectItem value="aparelho-estetico">Aparelho Estético</SelectItem>
                        <SelectItem value="invisalign">Invisalign</SelectItem>
                        <SelectItem value="ortodontia-lingual">Ortodontia Lingual</SelectItem>
                        <SelectItem value="harmonizacao">Harmonização Facial</SelectItem>
                        <SelectItem value="outro">Outro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-gray-700">Mensagem (opcional)</label>
                  <Textarea
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Conte-nos sobre suas expectativas ou dúvidas..."
                    rows={4}
                    className="border-gray-200"
                  />
                </div>

                <Button type="submit" className="w-full bg-gray-900 hover:bg-gray-800 h-12">
                  <Calendar className="h-5 w-5 mr-2" />
                  Solicitar Agendamento
                </Button>
              </form>

              <div className="pt-6 border-t border-gray-100">
                <p className="text-sm text-gray-600 text-center">
                  Ou entre em contato diretamente pelo WhatsApp: 
                  <a href="https://wa.me/5511999999999" className="text-gray-900 hover:underline ml-1">
                    (11) 9999-9999
                  </a>
                </p>
              </div>
            </div>
          </Card>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              {contactInfo.map((item, index) => (
                <Card key={index} className="p-6 bg-white border-gray-100">
                  <div className="flex items-start space-x-4">
                    <div className="bg-gray-100 rounded-lg p-3">
                      <item.icon className="h-6 w-6 text-gray-700" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-medium text-gray-900">{item.title}</h4>
                      <p className="text-gray-700">{item.info}</p>
                      <p className="text-sm text-gray-600">{item.detail}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <Card className="p-6 bg-white border-gray-100">
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Siga-nos no Instagram</h4>
                <div className="flex items-center space-x-3">
                  <Instagram className="h-5 w-5 text-gray-600" />
                  <a href="#" className="text-gray-700 hover:text-gray-900">@draacarolina.ortodontia</a>
                </div>
                <p className="text-sm text-gray-600">
                  Acompanhe transformações incríveis e dicas de cuidados bucais
                </p>
              </div>
            </Card>

            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1722407348642-3319d283687a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtZWRpY2FsJTIwb2ZmaWNlJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzU4NDkyNDc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Interior do consultório"
                className="w-full h-64 object-cover rounded-2xl shadow-lg"
              />
              <div className="absolute inset-0 bg-black/20 rounded-2xl flex items-center justify-center">
                <div className="text-center text-white">
                  <h5 className="text-lg font-medium mb-2">Nosso Consultório</h5>
                  <p className="text-sm">Ambiente moderno e acolhedor</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}