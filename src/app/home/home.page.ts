import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  n1='';
  n2='';
  res=0;
  mensagem='';

  constructor() {}

  alertButtons = {"ok"}

somar(){
  this.res=parsefloat(this.n1)+parseFloat(this.n2)

selecionarBanda(){
if(this.frutas=="grapes"){
  this.mensagem= 'Você selecionou a fruta Grape'
  
}

}

}
}
