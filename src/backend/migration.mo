import Map "mo:core/Map";
import List "mo:core/List";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import AccessControl "authorization/access-control";

module {
  type VegetableCategory = {
    id : Nat;
    name : Text;
    emoji : Text;
    description : Text;
  };

  type Product = {
    id : Nat;
    categoryId : Nat;
    name : Text;
    description : Text;
    price : Nat;
    unit : Text;
    imageUrl : Text;
    stock : Nat;
  };

  type CartItem = {
    productId : Nat;
    quantity : Nat;
  };

  type Order = {
    id : Nat;
    userId : Principal;
    items : [OrderItem];
    totalAmount : Nat;
    deliveryAddress : Text;
    paymentMethod : PaymentMethod;
    status : OrderStatus;
    createdAt : Int;
  };

  type OrderItem = {
    productId : Nat;
    quantity : Nat;
    priceAtOrder : Nat;
  };

  type PaymentMethod = {
    #cashOnDelivery;
    #jazzCash;
  };

  type OrderStatus = {
    #pending;
    #confirmed;
    #delivered;
    #cancelled;
  };

  type OldActor = {
    nextProductId : Nat;
    nextOrderId : Nat;
    categories : Map.Map<Nat, VegetableCategory>;
    products : Map.Map<Nat, Product>;
    carts : Map.Map<Principal, List.List<CartItem>>;
    orders : Map.Map<Nat, Order>;
    accessControlState : AccessControl.AccessControlState;
  };

  public func run(old : OldActor) : OldActor {
    let newProducts = old.products.filter(
      func(_id, product) {
        if (product.categoryId == 2) {
          // Keep only Carrots and Radish for Root Vegetables
          product.name.contains(#text "Carrot") or product.name.contains(#text "Gajar") or product.name.contains(#text "Radish") or product.name.contains(#text "Mooli");
        } else {
          true;
        };
      }
    );

    {
      old with
      products = newProducts
    };
  };
};
