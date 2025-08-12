import { Component } from '@angular/core';
import { ThemeService } from './services/theme.service';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatBadgeModule } from '@angular/material/badge';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatTabsModule } from '@angular/material/tabs';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TooltipPosition, MatTooltipModule } from '@angular/material/tooltip';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { getColorForValue, getTextColorForValue } from './utils/chip.util';
import { CommonModule } from '@angular/common';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';

export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}

const ELEMENT_DATA: PeriodicElement[] = [
  { position: 1, name: 'Hydrogen', weight: 1.0079, symbol: 'H' },
  { position: 2, name: 'Helium', weight: 4.0026, symbol: 'He' },
  { position: 3, name: 'Lithium', weight: 6.941, symbol: 'Li' },
  { position: 4, name: 'Beryllium', weight: 9.0122, symbol: 'Be' },
  { position: 5, name: 'Boron', weight: 10.811, symbol: 'B' },
  { position: 6, name: 'Carbon', weight: 12.0107, symbol: 'C' },
  { position: 7, name: 'Nitrogen', weight: 14.0067, symbol: 'N' },
  { position: 8, name: 'Oxygen', weight: 15.9994, symbol: 'O' },
  { position: 9, name: 'Fluorine', weight: 18.9984, symbol: 'F' },
  { position: 10, name: 'Neon', weight: 20.1797, symbol: 'Ne' },
];
@Component({
  selector: 'app-root',
  standalone: true,
  providers: [provideNativeDateAdapter()],
  imports: [
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatToolbarModule,
    MatChipsModule,
    MatCheckboxModule,
    MatFormFieldModule,
    FormsModule,
    MatInputModule,
    MatTableModule,
    MatExpansionModule,
    MatBadgeModule,
    MatDatepickerModule,
    MatTabsModule,
    MatTooltipModule,
    ReactiveFormsModule,
    MatSelectModule,
    CommonModule,
    MatSlideToggleModule,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  constructor(public theme: ThemeService, private _snackBar: MatSnackBar) {}

  //snackbar
  openSnackBar(message: string, action: string) {
    this._snackBar.open(message, action);
  }
  onToggle() {
    this.theme.toggle();
  }
  displayedColumns: string[] = ['position', 'name', 'weight', 'symbol'];
  dataSource = ELEMENT_DATA;

  panelOpenState = false; //expansion togggle
  //badge
  hidden = false;
  toggleBadgeVisibility() {
    this.hidden = !this.hidden;
  }
  //tool tips
  positionOptions: TooltipPosition[] = [
    'after',
    'before',
    'above',
    'below',
    'left',
    'right',
  ];
  position = new FormControl(this.positionOptions[0]);

  //chip colors
  scores = [95, 82, 68, 55, 30];

  getColor(value: number): string {
    return getColorForValue(value);
  }

  getTextColor(value: number): string {
    return getTextColorForValue(value);
  }
  // getColor(value: number) {
  //   return this.getBackgroundColorValue(value);
  // }
  // getTextColor(value: number) {
  //   return this.getTextColorValue(value);
  // }

  // getColorForValue(value: number) {
  //   document.documentElement.style.setProperty(
  //     '--chip-text',
  //     this.getTextColorValue(value)
  //   );
  //   return this.getBackgroundColorValue(value);
  // }

  // private getBackgroundColorValue(value: number): string {
  //   if (value > 90) return 'var(--color-green-bg)';
  //   if (value > 75) return 'var(--color-blue-bg)';
  //   if (value > 60) return 'var(--color-orange-bg)';
  //   if (value > 40) return 'var(--color-yellow-bg)';
  //   return 'var(--color-red-bg)';
  // }

  // private getTextColorValue(value: number): string {
  //   if (value > 90) return 'var(--color-green-text)';
  //   if (value > 75) return 'var(--color-blue-text)';
  //   if (value > 60) return 'var(--color-orange-text)';
  //   if (value > 40) return 'var(--color-yellow-text)';
  //   return 'var(--color-red-text)';
  // }
}
