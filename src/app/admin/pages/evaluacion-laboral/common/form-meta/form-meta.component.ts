import { CommonModule } from '@angular/common';
import { Component, EventEmitter, HostListener, Output } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { MetaValidators } from '../meta-validators';
import { InputGroup } from 'primeng/inputgroup';
import { InputGroupAddon } from 'primeng/inputgroupaddon';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faPercent, faTrash, faEnvelope, faPlus } from '@fortawesome/free-solid-svg-icons';
import { InputNumber } from 'primeng/inputnumber';
import { DatePickerModule } from 'primeng/datepicker';
import { TextareaModule } from 'primeng/textarea';
import { FloatLabel } from 'primeng/floatlabel';
import { FileUpload } from 'primeng/fileupload';
import { MessageService } from 'primeng/api';
// import { IftaLabelModule } from 'primeng/iftalabel';
import { FileUploadEvent } from 'primeng/fileupload';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-form-meta',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputTextModule,
    SelectModule,
    ButtonModule,
    InputGroup,
    InputGroupAddon,
    InputNumber,
    // IftaLabelModule,
    // FileUpload,
    TextareaModule,
    FloatLabel,
    DatePickerModule,
    FontAwesomeModule,
    ToastModule
  ],
  standalone: true,
  providers: [MessageService],
  templateUrl: './form-meta.component.html',
  styleUrl: './form-meta.component.scss'
})
export class FormMetaComponent {
  faPercent = faPercent;
  faTrash = faTrash;
  faEnvelope = faEnvelope;
  faPlus = faPlus;
  // Opciones para los p-select de estado
  estadosNormales = [
    { id: 1, label: 'Pendiente' },
    { id: 2, label: 'Observado' },
    { id: 3, label: 'Conforme' }
  ];
  estadosUltimaFila = [
    { id: 4, label: 'Pendiente de envío' },
    { id: 5, label: 'En elaboración' }
  ];

  @Output() metaSave = new EventEmitter<{Id: any, ObjSave: any}>();

  form!: FormGroup;
  loading = true;
  modo: 'crear' | 'editar' | 'ver' = 'crear';
  catalogoValorAlcanzado = [
    { label: '95%', value: '95%' },
    { label: '100%', value: '100%' },
    { label: '80%', value: '80%' }
  ];
  originalData: any = {};

  pesoActual: number = 0;

  files = [];

  totalSize : number = 0;

  totalSizePercent : number = 0;

  constructor(
    private fb: FormBuilder,
    public ref: DynamicDialogRef,
    public config: DynamicDialogConfig,
    private messageService: MessageService
  ) {
    console.log('form-meta');

    this.pesoActual = this.config.data?.pesoActual || 0;

    this.form = this.fb.group({
      prioridadAnual: ['', Validators.required],
      indicadorProducto: ['', Validators.required],
      sentidoIndicador: ['', Validators.required],
      tipoValor: ['Porcentaje', Validators.required],
      valorEsperado: [0, Validators.required],
      peso: ['', [Validators.required, MetaValidators.pesoTotalValidator(this.pesoActual)]],

      // Añadimos el FormArray para las listas dinámicas
      evidenciasComentarios: this.fb.array([]), 

      // comentario: ['', Validators.required],
      valorAlcanzado: ['', Validators.required],
      puntajeMeta: ['', [Validators.required, Validators.min(0), Validators.max(100)]]
    });


  }

  ngOnInit(): void {
    // Simula loading y carga de catálogos
    setTimeout(() => {
      const data = this.config.data;
      if (data && data.DataFull) {
        this.modo = data.DataFull.id ? 'editar' : 'crear';
        this.originalData = { ...data.DataFull };
      } else {
        this.modo = 'crear';
      }

      //HERE SET DATA IF EXISTS
      if (data && data.DataFull) {
        this.form.patchValue({
          prioridadAnual: data.DataFull.prioridadAnual || '',
          indicadorProducto: data.DataFull.indicadorProducto || '',
          sentidoIndicador: data.DataFull.sentidoIndicador || '',
          valorEsperado: data.DataFull.valorEsperado || 0,
          // comentario: data.DataFull.comentario || '',
          valorAlcanzado: data.DataFull.valorAlcanzado || '',
          puntajeMeta: data.DataFull.puntajeMeta || ''
        });
      }
      
      if (data && data.DataFull && data.DataFull.ver === true) {
        this.modo = 'ver';
        this.form.disable();
      }
      this.loading = false;
    }, 800); // Simula carga

  }

  // Getter para acceder fácilmente al FormArray desde el template
  get evidenciasComentarios(): FormArray {
    return this.form.get('evidenciasComentarios') as FormArray;
  }

  // Crea un FormGroup para una nueva fila (combinando ambas listas)
  crearItemEvidenciaComentario(data: any = {}): FormGroup {
    return this.fb.group({
      // Campos de Solicitud de Evidencia
      descripcionEvidencia: [data.descripcionEvidencia || '', Validators.required],
      plazo: [data.plazo ? new Date(data.plazo) : '', Validators.required],
      
      // Campos de Comentario
      descripcionComentario: [data.descripcionComentario || '', Validators.required],
      archivoEvidencia: [data.archivoEvidencia || null],
      estado: [data.estado || null, Validators.required]
    });
  }

  // Añade una nueva fila a ambas listas
  agregarItem() {
    this.evidenciasComentarios.push(this.crearItemEvidenciaComentario());
  }

  // Elimina una fila por su índice
  eliminarItem(index: number) {
    this.evidenciasComentarios.removeAt(index);
  }

  // Acción para el botón de email (visual por ahora)
  enviarCorreo(index: number) {
    console.log(`Simulando envío de correo para la fila ${index}`);
    // Aquí iría la lógica para llamar a un servicio
  }

  cerrar() {
    this.ref.close();
  }

  toggleValorEsperado(){
    
    const tipoValor = this.form.get('tipoValor')?.value;
    if(tipoValor === 'Porcentaje'){
      this.form.get('tipoValor')?.setValue('Arabigo');
    } else if(tipoValor === 'Arabigo'){
      this.form.get('tipoValor')?.setValue('Porcentaje');
    }
  }

  // choose(event: any, callback: any) {
  //   debugger

  //   callback();
  // }

  // onRemoveTemplatingFile(event: any, file: any, removeFileCallback: any, index: any) {
  //   debugger

  //     removeFileCallback(event, index);
  //     // this.totalSize -= parseInt(this.formatSize(file.size));
  //     this.totalSizePercent = this.totalSize / 10;
  // }

  // onClearTemplatingUpload(clear: any) {
  //   debugger

  //     clear();
  //     this.totalSize = 0;
  //     this.totalSizePercent = 0;
  // }

  // onTemplatedUpload() {
  //     this.messageService.add({ severity: 'info', summary: 'Success', detail: 'File Uploaded', life: 3000 });
  // }

  //Esto es para subir al servidor
  // uploadEvent(callback: any) {
  //   debugger
  //     callback();
  // }

  guardar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const objSave = this.form.value;
    // Devuelve todo el objeto y los campos modificados
    const modificados: any = {};
    Object.keys(objSave).forEach(key => {
      if (objSave[key] !== this.originalData[key]) {
        modificados[key] = objSave[key];
      }
    });
    this.ref.close({
      Id: this.config.data?.Id,
      ObjSave: this.config.data?.devolverSoloModificados ? modificados : objSave
    });
  }

  @HostListener('window:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    if (event.ctrlKey && event.key.toUpperCase() === 'G') {
      event.preventDefault(); // evita que el navegador abra la búsqueda

      this.guardar();
    }
  }
}
