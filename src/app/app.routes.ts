import { Routes } from '@angular/router';
import { TicketListComponent } from './pages/ticket-list/ticket-list.component';
import { TicketFormComponent } from './pages/ticket-form/ticket-form.component';

export const routes: Routes = [
    {
        path:'',
        component:TicketListComponent
    },
    {
        path:'edit',
        component:TicketFormComponent
    }
];
