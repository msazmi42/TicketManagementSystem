import { Component, OnInit } from '@angular/core';
import { Ticket } from '../../interface/ticket';
import { TicketService } from '../../services/ticket.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TicketFormComponent } from "../ticket-form/ticket-form.component";

@Component({
  selector: 'app-ticket-list',
  imports: [CommonModule, FormsModule, TicketFormComponent],
  templateUrl: './ticket-list.component.html',
  styleUrl: './ticket-list.component.css'
})



export class TicketListComponent implements OnInit {
  tickets: Ticket[] = [];
  filteredTickets: Ticket[] = [];
  selectedStatus: string = 'Open';
  statuses: string[] = ['Open', 'Work in Progress', 'Hold', 'Rejected', 'Closed'];
  defaultStatus=this.statuses[0];

  showForm: boolean = false;
  selectedTicket: Ticket | null = null;

  constructor(private ticketService: TicketService) {}

  ngOnInit(): void {
    this.loadTickets();
  }

  loadTickets(): void {
    this.ticketService.getTickets().subscribe((data) => {
      this.tickets = data;
      this.applyFilter();
    });
  }

  applyFilter(): void {
    if (!this.selectedStatus) {
      this.filteredTickets = this.tickets;
    } else {
      this.filteredTickets = this.tickets.filter(
        t => t.status.toLowerCase() === this.selectedStatus.toLowerCase()
      );
    }
  }

  filterByStatus(): void {
    this.applyFilter();
  }

  openNewTicket(): void {
    this.selectedTicket = null;
    this.showForm = true;
  }

  editTicket(ticket: Ticket): void {
    this.selectedTicket = { ...ticket };
    this.showForm = true;
  }

  deleteTicket(id: number | undefined): void {
    if (id && confirm('Are you sure you want to delete this ticket?')) {
      this.ticketService.deleteTicket(id).subscribe(() => {
        this.loadTickets();
      });
    }
  }

  onFormClose(refresh: boolean): void {
    this.showForm = false;
    if (refresh) {
      this.loadTickets();
    }
  }
}

