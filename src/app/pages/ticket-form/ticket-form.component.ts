import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { Ticket } from '../../interface/ticket';
import { TicketService } from '../../services/ticket.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ticket-form',
  imports: [FormsModule,CommonModule],
  templateUrl: './ticket-form.component.html',
  styleUrl: './ticket-form.component.css'
})


export class TicketFormComponent implements OnChanges {
  @Input() ticket: Ticket | null = null;
  @Input() visible: boolean = false;
  @Output() onClose = new EventEmitter<boolean>();

  ticketData: Ticket = {
    title: '',
    description: '',
    status: 'Open',
  };

  statuses: string[] = ['Open', 'Work in Progress', 'Hold', 'Rejected', 'Closed'];

  constructor(private ticketService: TicketService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (this.ticket) {
      this.ticketData = { ...this.ticket };
    } else {
      this.ticketData = {
        title: '',
        description: '',
        status: 'Open'
      };
    }
  }

  submit(): void {
    if (this.ticket?.id) {
      this.ticketService.updateTicket(this.ticketData).subscribe(() => {
        this.onClose.emit(true);
      });
    } else {
      this.ticketService.createTicket(this.ticketData).subscribe(() => {
        this.onClose.emit(true);
      });
    }
  }

  close(): void {
    this.onClose.emit(false);
  }
}
