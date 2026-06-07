class Order{
    static nextId = 1;
    #discountRate;
    #items;
    constructor(discountRate = 0){
        this.orderID = Order.nextId++;
        this.#discountRate = discountRate;
        this.#items = [];
    }
    addItem(product){
        this.#items.push(product);
    }
    get subtotal(){
        return this.#items.reduce((sum, item) => {
            return sum + item.price * item.quantity;
        }, 0);
    }
    get discountAmount(){
        return this.subtotal * this.#discountRate;
    }
    get taxAmount(){
        return (this.subtotal - this.discountAmount) * 0.1;
    }
    get finalTotal(){
        return this.subtotal - this.discountAmount + this.taxAmount;
    }
}
let myOrder = new Order(0.1);

myOrder.addItem({ name: "Chuột không dây", price: 200000, quantity: 2 });
myOrder.addItem({ name: "Bàn phím cơ", price: 800000, quantity: 1 });
console.log("Đơn hàng 1: ");
console.log("ID: ", myOrder.orderID);
console.log("Tổng tạm tính: ", myOrder.subtotal);
console.log("Thuế VAT: ", myOrder.taxAmount);
console.log("Khách phải trả: ", myOrder.finalTotal);

let myOrder2 = new Order(0.1);
myOrder2.addItem({ name: "Chuột không dây", price: 200000, quantity: 2 });
myOrder2.addItem({ name: "Bàn phím cơ", price: 800000, quantity: 1 });
myOrder2.addItem({ name: "Pad 1m2", price: 800000, quantity: 1 });
console.log("Đơn hàng 2: ");
console.log("ID: ", myOrder2.orderID);
console.log("Tổng tạm tính: ", myOrder2.subtotal);
console.log("Thuế VAT: ", myOrder2.taxAmount);
console.log("Khách phải trả: ", myOrder2.finalTotal);