abstract class Operation {
  protected dateOperation: string;
  protected montantOperation: number;

  constructor(dateOperation: string, montantOperation: number) {
    this.dateOperation = dateOperation;
    this.montantOperation = montantOperation;
  }

  abstract getType(): string;

  getDateOperation(): string {
    return this.dateOperation;
  }

  getMontantOperation(): number {
    return this.montantOperation;
  }
}

class Credit extends Operation {
  getType(): string {
    return "CREDIT";
  }
}

class Debit extends Operation {
  getType(): string {
    return "DEBIT";
  }
}

let operations: Operation[] = [
  new Credit("2026-01-15", 500),
  new Debit("2026-01-20", 200),
  new Credit("2026-02-10", 1000),
  new Debit("2026-02-15", 300),
];

for (let operation of operations) {
  console.log(
    operation.getType() +
      " : " +
      operation.getDateOperation() +
      " - " +
      operation.getMontantOperation(),
  );
}

let solde = 0;
for (let operation of operations) {
  if (operation instanceof Credit) {
    solde += operation.getMontantOperation();
  } else if (operation instanceof Debit) {
    solde -= operation.getMontantOperation();
  }
}
console.log("Solde = " + solde);
