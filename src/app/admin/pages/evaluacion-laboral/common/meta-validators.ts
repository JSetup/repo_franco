import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";

export class MetaValidators {
  static pesoTotalValidator(pesoActual: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      // Si no hay valor, no se valida para no interferir con 'required'
      if (!control.value) {
        return null;
      }

      // Convierte el valor del input (ej: '25%') a un número
      const nuevoPeso = parseFloat(String(control.value).replace('%', '')) || 0;

      if (pesoActual + nuevoPeso > 100) {
        // La validación falla: retorna un objeto de error
        return {
          pesoExcedido: {
            pesoActual: pesoActual,
            nuevoPeso: nuevoPeso,
            total: pesoActual + nuevoPeso,
          },
        };
      }

      // La validación es exitosa
      return null;
    };
  }
}
