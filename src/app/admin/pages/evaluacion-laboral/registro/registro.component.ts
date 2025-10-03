import { CommonModule } from '@angular/common';
import { Component, HostListener, Input, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { CheckboxModule } from 'primeng/checkbox';
import { SafeHtmlPipe } from '../../../pipe/safe-html.pipe';
import { ButtonModule } from 'primeng/button';
import { DatePickerModule } from 'primeng/datepicker';
import { MessageService } from 'primeng/api';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { FormMetaComponent } from '../common/form-meta/form-meta.component';
import { Toast } from 'primeng/toast';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faEye, faPlus, faCaretDown, faCheckDouble, faSignature, faEllipsisVertical, faBars } from '@fortawesome/free-solid-svg-icons';
import { Menu } from 'primeng/menu';
import { MenuItem } from 'primeng/api';
import { ButtonGroupModule } from 'primeng/buttongroup';
import { PanelModule } from 'primeng/panel';

interface Segmento {
    id: number;
    nombre: string;
}

@Component({
  selector: 'app-registro',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputTextModule,
    SelectModule,
    CheckboxModule,
    SafeHtmlPipe,
    ButtonModule,
    ButtonGroupModule,
    DatePickerModule,
    Toast,
    FontAwesomeModule,
    Menu,
    PanelModule
  ],
  providers: [DialogService, MessageService],
  templateUrl: './registro.component.html',
  styleUrl: './registro.component.scss'
})
export class RegistroComponent implements OnDestroy {

  faPlus = faPlus;
  faEye = faEye;
  faCaretDown = faCaretDown;
  faEllipsisVertical = faEllipsisVertical;
  faBars = faBars;
  
  ref: DynamicDialogRef | undefined;

  registroForm!: FormGroup;
  segm: Segmento[] = [
    { id: 1, nombre: 'Segmento 1' },
    { id: 2, nombre: 'Segmento 2' },
    // ...otros segmentos
  ];

  metas = [
    // Ejemplo de datos:
    {
      prioridadAnual: 'Realizar valoración',
      indicadorProduc: '% de valoración de bono',
      comentario: 'Logrado',
      tipoValor: 'Porcentaje',
      valorEsperado: '95%',
      peso: '25%',
      valorAlcanzado: '95%',
      puntaje: 25.0
    },
    {
      prioridadAnual: 'Realizar valoración 2',
      indicadorProduc: '% de valoración de bono',
      comentario: 'Logrado',
      tipoValor: 'Arabigo',
      valorEsperado: '20',
      peso: '75%',
      valorAlcanzado: '80%',
      puntaje: 12.5
    }
  ];

  // Opciones para el nuevo campo del formulario
  opcionesEvidencia = [
    { label: 'Sí', value: 'Sí' },
    { label: 'No', value: 'No' }
  ];

  items: MenuItem[] | undefined;

  constructor(private fb: FormBuilder, 
    private dialogService: DialogService, 
    private messageService: MessageService ) {}

  ngOnInit(): void {

    this.items = [
      {
        label: 'Opciones',
        items: [
          {
            label: 'Firma planificación',
            data: { fa: faSignature } //icon: 'fa-solid fa-house'
          },
          {
            label: 'Firma final',
            data: { fa: faSignature }//icon: 'pi pi-file-check'
          },
          { separator: true },
          {
            label: 'Cerrar',
            data: { fa: faCheckDouble } //icon: 'pi pi-check'
          }
        ]
      }
    ];

    this.registroForm = this.fb.group({
      dniEvaluado: ['', [Validators.required, Validators.pattern(/^\d{8}$/)]],
      apellidosNombresEvaluado: ['', [Validators.required, Validators.pattern(/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/)]],
      puestoEvaluado: ['', [Validators.required, Validators.pattern(/^[A-Za-z0-9\s]+$/)]],
      segmentoEvaluado: [null, Validators.required],
      nombreUnidadOrganizacionEvaluado: ['', [Validators.required, Validators.pattern(/^[A-Za-z0-9\s]+$/)]],

      dniEvaluador: ['', [Validators.required, Validators.pattern(/^\d{8}$/)]],
      apellidosNombresEvaluador: ['', [Validators.required, Validators.pattern(/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/)]],
      puestoEvaluador: ['', [Validators.required, Validators.pattern(/^[A-Za-z0-9\s]+$/)]],
      segmentoEvaluador: [null, Validators.required],
      nombreUnidadOrganizacionEvaluador: ['', [Validators.required, Validators.pattern(/^[A-Za-z0-9\s]+$/)]],

      autorizacionNotificacion: [false, Validators.requiredTrue],

      servidorAsistioReu: [null, [Validators.required]],
      fechaFijacionMetas: ['', [Validators.required]],

      evidenciaPerEvaluacion: [null, [Validators.required]],

      permanenciaPuesto: [null, Validators.required],
      juntaDirectiva: [null, Validators.required],
      puntuacionFinal: ['', [Validators.required]],
      calificacion: ['', [Validators.required]],
      accionesCapacitacion: [''],
      otrasAccionesMejoraDesempServidorEva: [''],
      fechaReunionRetroFinal: ['', [Validators.required]]
    });
  }

  agregarMeta() {
    // Lógica para agregar una nueva meta (abrir modal, formulario, etc.)
    // this.metas.push({
    //   prioridadAnual: 'Nueva Prioridad',
    //   indicadorProduc: 'Nuevo indicadorProduc',
    //   comentario: 'Comentario',
    //   valorAlcanzado: '0%',
    //   puntaje: 0.0
    // });


    this.ref = this.dialogService.open(FormMetaComponent, {
      header: 'Agregar Nueva Meta',
      width: '80vw',
      // styleClass: 'max-w-lg w-full',
      data: {
        pesoActual: this.totalPeso // pasar el peso actual para validación
      },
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
        this.metas.push(result.ObjSave);
      }
    });
  }

  verMeta(meta: any) {
    // Lógica para ver detalles de la meta (abrir modal, navegar, etc.)
    this.ref = this.dialogService.open(FormMetaComponent, {
      header: 'Ver Meta',
      width: '80vw',
      // styleClass: 'max-w-lg w-full',
      data: {
        Id: meta.id,
        DataFull: meta,
        IdUsuario: 123, // fantasma
        pesoActual: this.totalPeso 
      },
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
        this.messageService.add({severity:'success', summary:'Guardado', detail:'Meta actualizada correctamente'});
        // actualizar listadode metas
      }
    });
  }

  get totalPeso(): number {
    return this.metas.reduce((sum, meta) => {
      // Convierte el string '25%' a un número 25
      const pesoNumerico = parseFloat(meta.peso.replace('%', '')) || 0;
      return sum + pesoNumerico;
    }, 0);
  }

  // Propiedad computada para la suma total del puntaje
  get totalPuntaje(): number {
    return this.metas.reduce((sum, meta) => sum + (meta.puntaje || 0), 0);
  }

  guardar() { 
    this.messageService.add({severity:'success', summary:'Guardado', detail:'Evaluación guardada correctamente'});
  }

  
  @HostListener('window:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    if (event.ctrlKey && event.key.toUpperCase() === 'G') {
      event.preventDefault(); // evita que el navegador abra la búsqueda

      if(this.ref){
        let asd = this.dialogService.getInstance(this.ref);
        console.log('asd', asd);
      }

      if(!this.ref){
        this.guardar();
      }

    }
  }

  ngOnDestroy(): void {
    // throw new Error('Method not implemented.');
    console.log('ngOnDestroy');
    if (this.ref) {
        this.ref.close();
    }
  }
}
