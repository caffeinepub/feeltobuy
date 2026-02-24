import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Principal "mo:core/Principal";
import Order "mo:core/Order";

actor {
  var nextOrderId = 0;
  let products = Map.empty<Text, Product>();
  let orders = Map.empty<Text, Order>();
  let carts = Map.empty<Principal, Cart>();

  type Product = {
    name : Text;
    description : Text;
    price : Nat;
    imageUrl : Text;
    stock : Nat;
    category : Text;
  };

  type Cart = {
    items : Map.Map<Text, Nat>; // ProductId -> Quantity
  };

  type Order = {
    id : Text;
    products : Map.Map<Text, Nat>;
    total : Nat;
    status : OrderStatus;
  };

  type OrderStatus = {
    #Pending;
    #Shipped;
    #Delivered;
    #Cancelled;
  };

  type OrderView = {
    id : Text;
    products : [(Text, Nat)];
    total : Nat;
    status : OrderStatus;
  };

  module Product {
    public func compareByPrice(p1 : Product, p2 : Product) : Order.Order {
      Nat.compare(p1.price, p2.price);
    };
  };

  // Product management
  public shared ({ caller }) func addProduct(id : Text, product : Product) : async () {
    products.add(id, product);
  };

  public query ({ caller }) func getProduct(id : Text) : async Product {
    switch (products.get(id)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product };
    };
  };

  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray().sort(Product.compareByPrice);
  };

  public query ({ caller }) func getProductsByCategory(category : Text) : async [Product] {
    products.values().toArray().filter(func(p) { p.category == category });
  };

  // Cart management
  public shared ({ caller }) func addToCart(productId : Text, quantity : Nat) : async () {
    let currentCart = switch (carts.get(caller)) {
      case (null) { { items = Map.empty<Text, Nat>() } };
      case (?cart) { cart };
    };
    currentCart.items.add(productId, quantity);
    carts.add(caller, currentCart);
  };

  public query ({ caller }) func getCart() : async [(Text, Nat)] {
    switch (carts.get(caller)) {
      case (null) { [] };
      case (?cart) { cart.items.toArray() };
    };
  };

  // Order management
  public shared ({ caller }) func placeOrder() : async Text {
    let cart = switch (carts.get(caller)) {
      case (null) { Runtime.trap("Cart is empty") };
      case (?cart) { cart };
    };

    let orderId = nextOrderId.toText();
    nextOrderId += 1;

    let order : Order = {
      id = orderId;
      products = cart.items;
      total = calculateTotal(cart.items);
      status = #Pending;
    };

    orders.add(orderId, order);
    carts.remove(caller);
    orderId;
  };

  public query ({ caller }) func getOrder(orderId : Text) : async OrderView {
    switch (orders.get(orderId)) {
      case (null) { Runtime.trap("Order not found") };
      case (?order) {
        {
          id = order.id;
          products = order.products.toArray();
          total = order.total;
          status = order.status;
        };
      };
    };
  };

  func calculateTotal(items : Map.Map<Text, Nat>) : Nat {
    let productsMap = products;
    var total = 0;
    items.forEach(
      func(productId, quantity) {
        switch (productsMap.get(productId)) {
          case (?product) { total += product.price * quantity };
          case (null) { () };
        };
      }
    );
    total;
  };
};
