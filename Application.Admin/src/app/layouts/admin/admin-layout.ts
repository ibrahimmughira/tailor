import { CustomDialogService } from './../../core/services/custom-dialog.service';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../components/header/header.component';
import { SidebarComponent } from '../components/sidebar/sidebar.component';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-admin-layout',
  imports: [RouterOutlet, HeaderComponent, SidebarComponent,ToastModule],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.scss',
})
export class AdminLayoutComponent {
  // CustomDialogService = inject(CustomDialogService);
  collapsed = signal<boolean>(false); // للتحكم بطي الشريط الجانبي
  toggleCollapsed() {
    this.collapsed.update((value) => !value);
  }


}
