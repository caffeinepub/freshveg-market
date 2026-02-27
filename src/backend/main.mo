import Map "mo:core/Map";
import Array "mo:core/Array";
import List "mo:core/List";
import Order "mo:core/Order";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  module VegetableCategory {
    public func compareById(a : VegetableCategory, b : VegetableCategory) : Order.Order {
      Nat.compare(a.id, b.id);
    };
  };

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

  module Product {
    public func compareByCategoryId(a : Product, b : Product) : Order.Order {
      Nat.compare(a.categoryId, b.categoryId);
    };

    public func compareById(a : Product, b : Product) : Order.Order {
      Nat.compare(a.id, b.id);
    };
  };

  public type CartItem = {
    productId : Nat;
    quantity : Nat;
  };

  public type Order = {
    id : Nat;
    userId : Principal;
    items : [OrderItem];
    totalAmount : Nat;
    deliveryAddress : Text;
    paymentMethod : PaymentMethod;
    status : OrderStatus;
    createdAt : Time.Time;
  };

  public type OrderItem = {
    productId : Nat;
    quantity : Nat;
    priceAtOrder : Nat;
  };

  public type PaymentMethod = {
    #cashOnDelivery;
    #jazzCash;
  };

  public type OrderStatus = {
    #pending;
    #confirmed;
    #delivered;
    #cancelled;
  };

  public type UserProfile = {
    name : Text;
  };

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  var nextProductId = 15;
  var nextOrderId = 1;

  let categories = Map.fromIter<Nat, VegetableCategory>(
    [
      (1, { id = 1; name = "Leafy Greens"; emoji = "🥬"; description = "Fresh and healthy leafy vegetables like spinach and lettuce."; }),
      (2, { id = 2; name = "Root Vegetables"; emoji = "🥕"; description = "Nutritious vegetables that grow underground, including carrots and potatoes. "; }),
      (3, { id = 3; name = "Gourds"; emoji = "🍆"; description = "Versatile vegetables like cucumbers, pumpkins, and bottle gourds."; }),
      (4, { id = 4; name = "Fresh Herbs"; emoji = "🌿"; description = "Aromatic herbs such as mint and coriander to enhance flavor."; }),
    ].values()
  );

  let products = Map.fromIter<Nat, Product>(
    [
      // Leafy Greens (categoryId=1)
      (1, { id = 1; categoryId = 1; name = "Spinach (Palak)"; price = 60; unit = "bunch"; imageUrl = "https://images.unsplash.com/photo-1576045057995-568f588f82fb"; stock = 50; description = "Fresh and tender spinach, rich in iron."; }),
      (2, { id = 2; categoryId = 1; name = "Coriander (Dhania)"; price = 30; unit = "bunch"; imageUrl = "https://images.unsplash.com/photo-1526318896980-cf78c088247c"; stock = 100; description = "Aromatic coriander leaves for garnishing and flavor."; }),
      (3, { id = 3; categoryId = 1; name = "Mint Leaves (Podina)"; price = 25; unit = "bunch"; imageUrl = "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1"; stock = 70; description = "Refreshing mint leaves for chutneys and beverages."; }),

      // Root Vegetables (categoryId=2)
      (4, { id = 4; categoryId = 2; name = "Potato (Aloo)"; price = 80; unit = "1kg"; imageUrl = "potato"; stock = 100; description = "Farm-fresh potatoes, 1kg. A kitchen staple perfect for curries, fries, and more."; }),
      (5, { id = 5; categoryId = 2; name = "Tomato (Tamatar)"; price = 120; unit = "1kg"; imageUrl = "tomato"; stock = 80; description = "Ripe, juicy tomatoes, 1kg. Full of flavor for curries, salads, and sauces."; }),
      (6, { id = 6; categoryId = 2; name = "Onion (Pyaaz)"; price = 150; unit = "1kg"; imageUrl = "onion"; stock = 90; description = "Fresh golden onions, 1kg. The essential base for every dish. "; }),
      (7, { id = 7; categoryId = 2; name = "Carrots (Gajar)"; price = 80; unit = "kg"; imageUrl = "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37"; stock = 40; description = "Sweet and crunchy carrots, perfect for salads and cooking."; }),
      (8, { id = 8; categoryId = 2; name = "Radish (Mooli)"; price = 35; unit = "kg"; imageUrl = "https://images.unsplash.com/photo-1593105544559-ecb03bf76f82"; stock = 60; description = "Crunchy white radish, perfect for salads and pickles."; }),

      // Gourds (categoryId=3)
      (9, { id = 9; categoryId = 3; name = "Bottle Gourd (Lauki)"; price = 60; unit = "piece"; imageUrl = "https://images.unsplash.com/photo-1604143424776-76f67df7d9d6"; stock = 30; description = "Light and nutritious bottle gourd, used in curries and soups."; }),
      (10, { id = 10; categoryId = 3; name = "Eggplant (Baingan)"; price = 50; unit = "kg"; imageUrl = "https://images.unsplash.com/photo-1503956007-3f28f5b3c985"; stock = 55; description = "Versatile eggplant, perfect for grilling, baking, and curries."; }),
      (11, { id = 11; categoryId = 3; name = "Cucumber (Kheera)"; price = 40; unit = "piece"; imageUrl = "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6"; stock = 70; description = "Cool and refreshing cucumbers, great for salads."; }),

      // Fresh Herbs (categoryId=4)
      (12, { id = 12; categoryId = 4; name = "Fenugreek Leaves (Methi)"; price = 50; unit = "bunch"; imageUrl = "https://images.unsplash.com/photo-1601493700631-2b16ec4b4716"; stock = 40; description = "Aromatic fenugreek leaves, used in various dishes."; }),
      (13, { id = 13; categoryId = 4; name = "Spring Onions (Hari Pyaaz)"; price = 35; unit = "bunch"; imageUrl = "https://images.unsplash.com/photo-1580910051074-3eb694886505"; stock = 60; description = "Fresh spring onions, great for salads and garnish."; }),
      (14, { id = 14; categoryId = 4; name = "Curry Leaves (Kadi Patta)"; price = 40; unit = "bunch"; imageUrl = "https://images.unsplash.com/photo-1615485500704-8e990f9900f7"; stock = 30; description = "Flavorful curry leaves, essential for Indian cuisine."; }),
    ].values()
  );

  let carts = Map.empty<Principal, List.List<CartItem>>();
  let orders = Map.empty<Nat, Order>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Category Management
  public query ({ caller }) func getAllCategories() : async [VegetableCategory] {
    let categoryArray = categories.values().toArray();
    categoryArray.sort(VegetableCategory.compareById);
  };

  // Product Management
  public query ({ caller }) func getAllProducts() : async [Product] {
    let productArray = products.values().toArray();
    productArray.sort(Product.compareById);
  };

  public query ({ caller }) func getProductsByCategory(categoryId : Nat) : async [Product] {
    let filteredArray = products.values().toArray().filter(
      func(product) {
        product.categoryId == categoryId;
      }
    );
    filteredArray.sort(Product.compareById);
  };

  public query ({ caller }) func getProduct(productId : Nat) : async ?Product {
    products.get(productId);
  };

  // Shopping Cart Management
  public query ({ caller }) func getCart() : async [CartItem] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access cart");
    };
    switch (carts.get(caller)) {
      case (null) { [] };
      case (?cart) { cart.toArray() };
    };
  };

  public shared ({ caller }) func addToCart(productId : Nat, quantity : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add to cart");
    };

    if (quantity == 0) {
      Runtime.trap("Quantity must be greater than zero");
    };

    switch (products.get(productId)) {
      case (null) {
        Runtime.trap("Product not found");
      };
      case (?product) {
        if (quantity > product.stock) {
          Runtime.trap("Insufficient stock available");
        };

        let currentCart = switch (carts.get(caller)) {
          case (null) { List.empty<CartItem>() };
          case (?cart) { cart };
        };

        let cartArray = currentCart.toArray();
        let existingIndex = cartArray.findIndex(
          func(item) {
            item.productId == productId;
          }
        );

        switch (existingIndex) {
          case (null) {
            currentCart.add({ productId; quantity });
          };
          case (?_index) {
            let clearedList = List.empty<CartItem>();
            let finalList = List.empty<CartItem>();

            for ((i, cartItem) in cartArray.enumerate()) {
              if (i != _index) {
                clearedList.add(cartItem);
              } else {
                finalList.add({ productId; quantity });
              };
            };

            currentCart.clear();
            currentCart.addAll(clearedList.values());
            currentCart.addAll(finalList.values());
          };
        };
        carts.add(caller, currentCart);
      };
    };
  };

  public shared ({ caller }) func removeFromCart(productId : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can remove from cart");
    };

    let currentCart = switch (carts.get(caller)) {
      case (null) { List.empty<CartItem>() };
      case (?cart) { cart };
    };

    let filteredArray = currentCart.toArray().filter(
      func(item) {
        item.productId != productId;
      }
    );

    currentCart.clear();
    currentCart.addAll(filteredArray.values());

    if (currentCart.isEmpty()) {
      carts.remove(caller);
    } else {
      carts.add(caller, currentCart);
    };
  };

  public shared ({ caller }) func updateCartItemQuantity(productId : Nat, quantity : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update cart");
    };

    if (quantity == 0) {
      Runtime.trap("Quantity must be greater than zero");
    };

    switch (products.get(productId)) {
      case (null) {
        Runtime.trap("Product not found");
      };
      case (?product) {
        if (quantity > product.stock) {
          Runtime.trap("Insufficient stock available");
        };

        let currentCart = switch (carts.get(caller)) {
          case (null) { List.empty<CartItem>() };
          case (?cart) { cart };
        };

        let cartArray = currentCart.toArray();
        let updatedArray = cartArray.map(
          func(item) {
            if (item.productId == productId) {
              { productId; quantity };
            } else {
              item;
            };
          }
        );

        currentCart.clear();
        currentCart.addAll(updatedArray.values());

        carts.add(caller, currentCart);
      };
    };
  };

  public shared ({ caller }) func clearCart() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can clear cart");
    };
    carts.remove(caller);
  };

  // Order Management
  public shared ({ caller }) func placeOrder(deliveryAddress : Text, paymentMethod : PaymentMethod) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can place orders");
    };

    let currentCart = switch (carts.get(caller)) {
      case (null) {
        Runtime.trap("Cart is empty");
      };
      case (?cart) {
        if (cart.isEmpty()) {
          Runtime.trap("Cart is empty");
        };
        cart;
      };
    };

    let cartItems = currentCart.toArray();

    // Calculate total amount and create order items
    var totalAmount = 0;
    var orderItems = List.empty<OrderItem>();

    for (cartItem in cartItems.values()) {
      if (cartItem.quantity == 0) {
        Runtime.trap("Invalid quantity for cart item");
      };

      switch (products.get(cartItem.productId)) {
        case (null) {
          Runtime.trap("Product not found");
        };
        case (?product) {
          if (cartItem.quantity > product.stock) {
            Runtime.trap("Insufficient stock for product");
          };

          let orderItem : OrderItem = {
            productId = cartItem.productId;
            quantity = cartItem.quantity;
            priceAtOrder = product.price;
          };

          orderItems.add(orderItem);

          let itemTotal = product.price * cartItem.quantity;
          totalAmount += itemTotal;
        };
      };
    };

    let order : Order = {
      id = nextOrderId;
      userId = caller;
      items = orderItems.toArray();
      totalAmount;
      deliveryAddress;
      paymentMethod;
      status = #pending;
      createdAt = Time.now();
    };

    orders.add(nextOrderId, order);
    nextOrderId += 1;

    // Deduct stock quantities for each ordered product
    for (cartItem in cartItems.values()) {
      switch (products.get(cartItem.productId)) {
        case (?product) {
          if (cartItem.quantity > product.stock) {
            Runtime.trap("Insufficient stock for product");
          };

          let updatedProduct : Product = {
            id = product.id;
            categoryId = product.categoryId;
            name = product.name;
            description = product.description;
            price = product.price;
            unit = product.unit;
            imageUrl = product.imageUrl;
            stock = product.stock - cartItem.quantity;
          };

          products.add(cartItem.productId, updatedProduct);
        };
        case (null) {
          Runtime.trap("Product not found");
        };
      };
    };

    clearCartInternal(caller);

    order.id;
  };

  // Helper function to clear cart
  func clearCartInternal(user : Principal) {
    carts.remove(user);
  };

  public query ({ caller }) func getOrders() : async [Order] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view orders");
    };
    let currentUserOrders = orders.values().toArray().filter(
      func(order) {
        order.userId == caller;
      }
    );
    currentUserOrders;
  };

  public query ({ caller }) func getAllOrders() : async [Order] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can access all orders");
    };
    orders.values().toArray();
  };
};
