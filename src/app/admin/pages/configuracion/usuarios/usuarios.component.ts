import { Component, OnDestroy, OnInit } from '@angular/core';
import { UsuariosService } from '../../../core/services/usuarios.service';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faRotate } from '@fortawesome/free-solid-svg-icons';
import { PanelModule } from 'primeng/panel';
import { Observable } from 'rxjs';
import { Usuario } from '../../../core/models/usuario';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { RegistroComponent } from './registro/registro.component';
import { ConfirmationService, MessageService } from 'primeng/api';
// import { ConfirmDialogModule } from 'primeng/confirmdialog';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, InputTextModule, FontAwesomeModule, PanelModule],
  // providers: [ConfirmationService],
  templateUrl: './usuarios.component.html',
  styleUrl: './usuarios.component.scss',
})
export class UsuariosComponent implements OnInit, OnDestroy {
  usuarios: Usuario[] = [];
  faRotate = faRotate;

  ref: DynamicDialogRef | undefined;


  constructor(
    private usuariosService: UsuariosService, 
    private dialogService: DialogService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService
  ) {}
  

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  OpenModalNuevoUsuario() {

    this.ref = this.dialogService.open(RegistroComponent, {
      header: 'Registro de Usuario',
      width: '80vw',
      // styleClass: 'max-w-lg w-full',
      // data: {
      //   pesoActual: this.totalPeso // pasar el peso actual para validación
      // },
      closable: true,
      contentStyle: { 'max-height': '80vh', overflow: 'auto' },
      breakpoints: {
          '960px': '75vw',
          '640px': '90vw'
      },
      draggable: true,
      modal: true
    });

    this.ref.onClose.subscribe((result) => {
      console.log('result', result);
      if (result) {
        this.messageService.add({severity:'success', summary:'Guardado', detail:'Meta guardada correctamente'});
        // actualizar listadode metas
        // this.metas.push(result.ObjSave);
      }
    });
  }

  OpenModalEditarUsuario(usuario: Usuario) {
    this.ref = this.dialogService.open(RegistroComponent, {
      header: 'Editar Usuario',
      width: '80vw',
      data: { id: usuario.id },
      closable: true,
      contentStyle: { 'max-height': '80vh', overflow: 'auto' },
      breakpoints: {
        '960px': '75vw',
        '640px': '90vw'
      },
      draggable: true,
      modal: true
    });

    this.ref.onClose.subscribe((result) => {
      if (result) {
        this.messageService.add({severity:'success', summary:'Actualizado', detail:'Usuario actualizado correctamente'});
        this.cargarUsuarios();
      }
    });
  }

  cargarUsuarios(){ 
    this.usuariosService.getUsuarios().subscribe((data) => {
      this.usuarios = data;
      console.log('Usuarios cargados:', this.usuarios);
    });
  }

  EliminarUsuario(event: Event, id: string) {
    
    this.confirmationService.confirm({
            target: event.target as EventTarget,
            message: 'Quieres eliminar este usuario?',
            header: 'Eliminar usuario',
            icon: 'pi pi-info-circle',
            rejectLabel: 'Cancel',
            rejectButtonProps: {
                label: 'Cancel',
                severity: 'secondary',
                outlined: true,
            },
            acceptButtonProps: {
                label: 'Delete',
                severity: 'danger',
            },
            accept: () => {

              this.usuariosService.eliminarUsuario(id).subscribe({
                next: () => {
                  this.messageService.add({ severity: 'success', summary: 'Deleted', detail: 'User deleted successfully' });   
                },
                error: () => {
                  this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Could not delete user' });
                }
              });
            },
            reject: () => {
                this.messageService.add({ severity: 'error', summary: 'Rejected', detail: 'You have rejected' });
            },
        });
  }

  ngOnDestroy(): void {
    //comentado porque ya se está eliminando en el mismo componente
    // if(this.ref){
    //   this.ref.close();
    // }
  }

}
