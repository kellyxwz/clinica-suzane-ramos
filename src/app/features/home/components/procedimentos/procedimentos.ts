import { Component } from '@angular/core';

@Component({
  selector: 'app-procedimentos',
  standalone: true,
  imports: [],
  templateUrl: './procedimentos.html',
  styleUrl: './procedimentos.css'
})
export class Procedimentos {

  procedimentos = [
    
    {
      categoria: 'ESTÉTICA FACIAL',
      nome: 'Limpeza de pele',
      imagem: 'images/limpeza-de-pele.jpg',
      descricao: 'Procedimento voltado à higienização da pele, remoção de impurezas e cuidados personalizados conforme as características de cada pessoa.',
      virado: false
    },
    {
      categoria: 'RENOVAÇÃO',
      nome: 'Peeling',
      imagem: 'images/peeling.jpg',
      descricao: 'Tratamento estético que utiliza agentes específicos para promover a renovação da pele, conforme avaliação individual.',
      virado: false
    },
    {
      categoria: 'REGENERAÇÃO',
      nome: 'Microagulhamento',
      imagem: 'images/microagulhamento.jpg',
      descricao: 'Procedimento realizado com microagulhas, seguindo protocolos individualizados de acordo com as características e necessidades da pele.',
      virado: false
    },
    {
      categoria: 'TERAPIA',
      nome: 'Ozonioterapia',
      imagem: 'images/ozonioterapia.jpg',
      descricao: 'Abordagem terapêutica com protocolos definidos após avaliação individual e considerando as necessidades de cada paciente.',
      virado: false
    },
    {
      categoria: 'CORPORAL',
      nome: 'Emagrecimento e gordura localizada',
      imagem: 'images/emagrecimento.jpg',
      descricao: 'Acompanhamento personalizado com foco nos objetivos individuais e nas necessidades de cada paciente.',
      virado: false
    },
    {
      categoria: 'CAPILAR',
      nome: 'Tratamentos capilares',
      imagem: 'images/tratamentos-capilares.jpg',
      descricao: 'Cuidados direcionados à saúde do couro cabeludo e dos fios, com protocolos individualizados após avaliação.',
      virado: false
    }
  ];

  alternarCard(procedimento: { virado: boolean }): void {
    procedimento.virado = !procedimento.virado;
  }
}