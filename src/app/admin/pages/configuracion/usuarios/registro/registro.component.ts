import { ChangeDetectionStrategy, Component, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { UsuariosService } from '../../../../core/services/usuarios.service';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { PanelModule } from 'primeng/panel';
import { CommonModule } from '@angular/common';
import { InputTextModule } from 'primeng/inputtext';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, InputTextModule, ButtonModule, SelectModule, PanelModule],
  templateUrl: './registro.component.html',
  styleUrl: './registro.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegistroComponent implements OnDestroy  {
  registroForm!: FormGroup;

  roles = [
    { label: 'Super Administrador', value: 'SUADM' },
    { label: 'Administrador', value: 'ADM' },
    { label: 'Usuario', value: 'USER' }
  ];

  tiposDocumento: any[] = [];
  condiciones: any[] = [];
  paises: any[] = [];
  departamentos: any[] = [];
  provincias: any[] = [];
  distritos: any[] = [];

  constructor(
    private fb: FormBuilder,
    private userService: UsuariosService,
    private messageService: MessageService,
    public ref: DynamicDialogRef,
    public config: DynamicDialogConfig,
  ) {}

  ngOnInit(): void {
    this.registroForm = this.fb.group({
      id: [''],
      usuario: ['', Validators.required],
      clave: ['', Validators.required],
      establecimientoId: ['', Validators.required],
      establecimiento: [''],
      rol: ['SUADM', Validators.required],
      servidor: this.fb.group({
        id: [''],
        tipoDocumento: ['', Validators.required],
        correo: ['', [Validators.required, Validators.email]],
        telefono: ['', [Validators.pattern(/^[0-9]*$/)]],
        numeroDocumento: ['', [Validators.required, Validators.pattern(/^[0-9]*$/)]],
        apellidos: ['', Validators.required],
        nombres: ['', Validators.required],
        puesto: [''],
        condicion: ['', Validators.required],
        segmento: [''],
        nombreUnidadOrganizacion: [''],
        direccion: this.fb.group({
          id: [''],
          pais: ['', Validators.required],
          departamento: [''],
          provincia: [''],
          distrito: [''],
          ubigeo: [''],
          direccion: [''],
          urbanizacion: ['']
        })
      })
    });

    this.cargarListas();

    const id = this.config?.data?.id as string | undefined;
    if (id) {
      this.cargarUsuario(id);
      this.registroForm.get('clave')?.clearValidators();
      this.registroForm.get('clave')?.updateValueAndValidity({ emitEvent: false });
      this.registroForm.get('establecimientoId')?.clearValidators();
      this.registroForm.get('establecimientoId')?.updateValueAndValidity({ emitEvent: false });
    }
  }

  get Servidor(): FormGroup {
    return this.registroForm.get('servidor') as FormGroup;
  }

  get Direccion() {
    return this.registroForm.get('servidor.direccion') as FormGroup;
  }

  cargarListas() {
    this.userService.obtenerTiposDocumento().subscribe(res => this.tiposDocumento = res);
    this.userService.obtenerCondiciones().subscribe(res => this.condiciones = res);
    this.userService.obtenerPaises().subscribe(res => this.paises = res);
  }

  private mapRolFromApi(rolApi: string): string {
    const map: Record<string, string> = {
      'SUPER ADMINISTRADOR': 'SUADM',
      'ADMINISTRADOR': 'ADM',
      'USUARIO': 'USER'
    };
    return map[rolApi?.toUpperCase?.()] ?? 'USER';
  }

  private cargarUsuario(id: string) {
    this.userService.getUsuario(id).subscribe(usuario => {
      this.registroForm.patchValue({
        id: usuario.id,
        usuario: usuario.usuario,
        establecimiento: usuario.establecimiento,
        rol: this.mapRolFromApi(usuario.rol)
      });

      const serv = usuario.servidor;
      this.Servidor.patchValue({
        id: serv.id,
        tipoDocumento: serv.tipoDocumento,
        correo: serv.correo,
        telefono: serv.telefono,
        numeroDocumento: serv.numeroDocumento,
        apellidos: serv.apellidos,
        nombres: serv.nombres,
        puesto: serv.puesto,
        condicion: serv.condicion,
        segmento: serv.segmento,
        nombreUnidadOrganizacion: serv.nombreUnidadOrganizacion,
      });

      const dir = serv.direccion;
      this.userService.obtenerPaises().subscribe(paises => {
        this.paises = paises;
        const paisObj = this.paises.find(p => (p.nombre || '').toUpperCase() === (dir.pais || '').toUpperCase());
        if (paisObj) {
          this.Direccion.get('pais')?.setValue(paisObj);
          this.userService.obtenerDepartamentos(paisObj.id).subscribe(deps => {
            this.departamentos = deps;
            const depObj = deps.find(d => (d.nombre || '').toUpperCase() === (dir.departamento || '').toUpperCase());
            if (depObj) {
              this.Direccion.get('departamento')?.setValue(depObj);
              this.userService.obtenerProvincias(depObj.id).subscribe(provs => {
                this.provincias = provs;
                const provObj = provs.find(p => (p.nombre || '').toUpperCase() === (dir.provincia || '').toUpperCase());
                if (provObj) {
                  this.Direccion.get('provincia')?.setValue(provObj);
                  this.userService.obtenerDistritos(provObj.id).subscribe(dists => {
                    this.distritos = dists;
                    const distObj = dists.find(d => (d.nombre || '').toUpperCase() === (dir.distrito || '').toUpperCase());
                    if (distObj) {
                      this.Direccion.get('distrito')?.setValue(distObj);
                    }
                  });
                }
              });
            }
          });
        }
      });

      this.Direccion.patchValue({
        id: dir.id,
        ubigeo: dir.ubigeo,
        direccion: dir.direccion,
        urbanizacion: dir.urbanizacion,
      });

      this.registroForm.markAsPristine();
    });
  }

  buscarEstablecimiento() {
    console.log('Buscar establecimiento');
  }

  guardar() {
    debugger
    if (this.registroForm.invalid) {
      this.registroForm.markAllAsTouched();
      this.messageService.add({ severity: 'warn', summary: 'Formulario incompleto', detail: 'Complete todos los campos obligatorios' });
      return;
    }

    const id = this.registroForm.get('id')?.value as string | undefined;
    const payload = this.construirPayload();

    if (id) {
      this.userService.actualizarUsuario(id, payload).subscribe({
        next: () => {
          this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Usuario actualizado correctamente' });
          this.ref.close(true);
        },
        error: () => this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo actualizar el usuario' })
      });
    } else {
      this.userService.registrarUsuario(this.registroForm.value).subscribe({
        next: () => {
          this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Usuario registrado correctamente' });
          this.ref.close(true);
        },
        error: () => this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo registrar el usuario' })
      });
    }
  }

  cerrar() {
    this.ref.close();
  }

  private construirPayload() {
    const frm = this.registroForm.value as any;

    const dir = frm.servidor?.direccion || {};
    const dirPayload = {
      pais: typeof dir.pais === 'object' ? dir.pais?.nombre : dir.pais,
      departamento: typeof dir.departamento === 'object' ? dir.departamento?.nombre : dir.departamento,
      provincia: typeof dir.provincia === 'object' ? dir.provincia?.nombre : dir.provincia,
      distrito: typeof dir.distrito === 'object' ? dir.distrito?.nombre : dir.distrito,
      ubigeo: dir.ubigeo,
      direccion: dir.direccion,
      urbanizacion: dir.urbanizacion,
    };

    const payload: any = {
      usuario: frm.usuario,
      clave: frm.clave || undefined,
      establecimientoId: frm.establecimientoId ? Number(frm.establecimientoId) : undefined,
      rol: frm.rol,
      servidor: {
        tipoDocumento: frm.servidor?.tipoDocumento,
        correo: frm.servidor?.correo,
        telefono: frm.servidor?.telefono,
        numeroDocumento: frm.servidor?.numeroDocumento,
        apellidos: frm.servidor?.apellidos,
        nombres: frm.servidor?.nombres,
        puesto: frm.servidor?.puesto,
        condicion: frm.servidor?.condicion,
        segmento: frm.servidor?.segmento,
        nombreUnidadOrganizacion: frm.servidor?.nombreUnidadOrganizacion,
        direccion: dirPayload,
      },
    };

    const clean = (obj: any) => Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined && v !== null && v !== ''));
    return {
      ...clean({ usuario: payload.usuario, clave: payload.clave, establecimientoId: payload.establecimientoId, rol: payload.rol }),
      servidor: clean({
        tipoDocumento: payload.servidor.tipoDocumento,
        correo: payload.servidor.correo,
        telefono: payload.servidor.telefono,
        numeroDocumento: payload.servidor.numeroDocumento,
        apellidos: payload.servidor.apellidos,
        nombres: payload.servidor.nombres,
        puesto: payload.servidor.puesto,
        condicion: payload.servidor.condicion,
        segmento: payload.servidor.segmento,
        nombreUnidadOrganizacion: payload.servidor.nombreUnidadOrganizacion,
        direccion: clean(dirPayload)
      })
    };
  }

  ngOnDestroy(): void {
    // throw new Error('Method not implemented.');
    console.log('ngOnDestroy');
    if (this.ref) {
        this.ref.close();
    }
  }
}

