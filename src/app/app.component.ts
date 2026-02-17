import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  // LOGIN
  role = '';
  email = '';
  password = '';
  isLoggedIn = false;
  errorMessage = '';

  coursRecents = [
    'Interaction Homme-Machine',
    'Programmation Web Avancée',
    'Génie Logiciel',
    'Bases de Données'
  ];

  login() {
    if (!this.email || !this.password || !this.role) {
      this.errorMessage = 'Tous les champs sont obligatoires';
      return;
    }
    this.isLoggedIn = true;
    this.errorMessage = '';
  }

  logout() {
    this.isLoggedIn = false;
    this.role = '';
    this.email = '';
    this.password = '';
  }

  action(msg: string) {
    alert(msg);
  }

  // =====================
  // ETUDIANT – listes
  // =====================
  showDevoirs = false;
  showExamens = false;

  devoirs = [
    { titre: 'Devoir IHM', cours: 'Interaction Homme-Machine', date: '20 Mars 2026' },
    { titre: 'Mini-projet Web', cours: 'Programmation Web', date: '25 Mars 2026' }
  ];

  examens = [
    { matiere: 'IHM', date: '30 Mars 2026', salle: 'Salle A' },
    { matiere: 'Génie Logiciel', date: '05 Avril 2026', salle: 'Salle B' }
  ];

  voirDevoirs() {
    this.showDevoirs = true;
    this.showExamens = false;
  }

  voirExamens() {
    this.showExamens = true;
    this.showDevoirs = false;
  }

  fermerListes() {
    this.showDevoirs = false;
    this.showExamens = false;
  }

  // =====================
  // TEACHER – données
  // =====================
  coursList = ['IHM', 'Programmation Web', 'Génie Logiciel'];
  devoirsList = [
    { titre: 'Devoir IHM', cours: 'IHM' },
    { titre: 'Projet Web', cours: 'Programmation Web' }
  ];
  examensList = [
    { matiere: 'IHM', date: '30 Mars 2026' },
    { matiere: 'Génie Logiciel', date: '05 Avril 2026' }
  ];

  nouveauCours = '';
  indexCours: number | null = null;

  nouveauDevoir = '';
  indexDevoir: number | null = null;

  nouvelExamen = '';
  indexExamen: number | null = null;

  // COURS
  selectionnerCours(i: number) { this.indexCours = i; this.nouveauCours = this.coursList[i]; }
  ajouterCours() { if(this.nouveauCours.trim()){ this.coursList.push(this.nouveauCours); this.resetCours(); } }
  modifierCours() { if(this.indexCours!==null){ this.coursList[this.indexCours]=this.nouveauCours; this.resetCours(); } }
  supprimerCours() { if(this.indexCours!==null){ this.coursList.splice(this.indexCours,1); this.resetCours(); } }
  resetCours() { this.nouveauCours=''; this.indexCours=null; }

  // DEVOIRS
  selectionnerDevoir(i:number){ this.indexDevoir=i; this.nouveauDevoir=this.devoirsList[i].titre; }
  ajouterDevoir(){ if(this.nouveauDevoir.trim()){ this.devoirsList.push({titre:this.nouveauDevoir, cours:'À définir'}); this.resetDevoir(); } }
  modifierDevoir(){ if(this.indexDevoir!==null){ this.devoirsList[this.indexDevoir].titre=this.nouveauDevoir; this.resetDevoir(); } }
  supprimerDevoir(){ if(this.indexDevoir!==null){ this.devoirsList.splice(this.indexDevoir,1); this.resetDevoir(); } }
  resetDevoir(){ this.nouveauDevoir=''; this.indexDevoir=null; }

  // EXAMENS
  selectionnerExamen(i:number){ this.indexExamen=i; this.nouvelExamen=this.examensList[i].matiere; }
  ajouterExamen(){ if(this.nouvelExamen.trim()){ this.examensList.push({matiere:this.nouvelExamen, date:'À définir'}); this.resetExamen(); } }
  modifierExamen(){ if(this.indexExamen!==null){ this.examensList[this.indexExamen].matiere=this.nouvelExamen; this.resetExamen(); } }
  supprimerExamen(){ if(this.indexExamen!==null){ this.examensList.splice(this.indexExamen,1); this.resetExamen(); } }
  resetExamen(){ this.nouvelExamen=''; this.indexExamen=null; }

  // =====================
  // ADMIN – données
  // =====================
  formationsList: string[] = ['Master IHM', 'Master Génie Logiciel'];
  tuteursList: string[] = ['Mme Diallo', 'M. Ndiaye'];

  nouveauFormation = '';
  indexFormation: number | null = null;

  nouveauTuteur = '';
  indexTuteur: number | null = null;

  // FORMATIONS
  selectionnerFormation(i: number) {
    this.indexFormation = i;
    this.nouveauFormation = this.formationsList[i];
  }

  ajouterFormation() {
    if (this.nouveauFormation.trim()) {
      this.formationsList.push(this.nouveauFormation);
      this.resetFormation();
    }
  }

  modifierFormation() {
    if (this.indexFormation !== null) {
      this.formationsList[this.indexFormation] = this.nouveauFormation;
      this.resetFormation();
    }
  }

  supprimerFormation() {
    if (this.indexFormation !== null) {
      this.formationsList.splice(this.indexFormation, 1);
      this.resetFormation();
    }
  }

  resetFormation() {
    this.nouveauFormation = '';
    this.indexFormation = null;
  }

  // TUTEURS
  selectionnerTuteur(i: number) {
    this.indexTuteur = i;
    this.nouveauTuteur = this.tuteursList[i];
  }

  ajouterTuteur() {
    if (this.nouveauTuteur.trim()) {
      this.tuteursList.push(this.nouveauTuteur);
      this.resetTuteur();
    }
  }

  supprimerTuteur() {
    if (this.indexTuteur !== null) {
      this.tuteursList.splice(this.indexTuteur, 1);
      this.resetTuteur();
    }
  }

  resetTuteur() {
    this.nouveauTuteur = '';
    this.indexTuteur = null;
  }

}
