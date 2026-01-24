import { Component } from '@angular/core';

interface BidEntry {
  id: number;
  amount: number;
  tvaRecuperable: boolean;
  fees: number;
  tva: number;
  technicalFee: number;
  total: number;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  newAmount = 0;
  tvaRecuperable = false;
  bids: BidEntry[] = [];
  private nextId = 1;

  get previewFees(): number {
    return this.calculateFees(this.newAmount);
  }

  get previewTva(): number {
    return this.calculateTva(this.newAmount, this.tvaRecuperable);
  }

  get previewTotal(): number {
    return this.calculateTotal(this.newAmount, this.tvaRecuperable);
  }

  addBid(): void {
    if (!this.newAmount || this.newAmount <= 0) {
      return;
    }

    const fees = this.calculateFees(this.newAmount);
    const tva = this.calculateTva(this.newAmount, this.tvaRecuperable);
    const technicalFee = 100;
    const total = this.newAmount + fees + tva + technicalFee;

    this.bids = [
      {
        id: this.nextId,
        amount: this.newAmount,
        tvaRecuperable: this.tvaRecuperable,
        fees,
        tva,
        technicalFee,
        total
      },
      ...this.bids
    ];

    this.nextId += 1;
    this.newAmount = 0;
    this.tvaRecuperable = false;
  }

  removeBid(entry: BidEntry): void {
    this.bids = this.bids.filter((bid) => bid.id !== entry.id);
  }

  get totalAmount(): number {
    return this.bids.reduce((sum, bid) => sum + bid.amount, 0);
  }

  get totalFees(): number {
    return this.bids.reduce((sum, bid) => sum + bid.fees, 0);
  }

  get totalTva(): number {
    return this.bids.reduce((sum, bid) => sum + bid.tva, 0);
  }

  get totalTechnicalFees(): number {
    return this.bids.reduce((sum, bid) => sum + bid.technicalFee, 0);
  }

  get grandTotal(): number {
    return this.bids.reduce((sum, bid) => sum + bid.total, 0);
  }

  private calculateFees(amount: number): number {
    return amount * 0.12;
  }

  private calculateTva(amount: number, tvaRecuperable: boolean): number {
    return tvaRecuperable ? amount * 0.2 : 0;
  }

  private calculateTotal(amount: number, tvaRecuperable: boolean): number {
    return amount + this.calculateFees(amount) + this.calculateTva(amount, tvaRecuperable) + 100;
  }
}
