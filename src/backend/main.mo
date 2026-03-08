import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";

actor {
  type MenuItem = {
    name : Text;
    description : Text;
    priceINR : Nat;
    category : Text;
  };

  type Review = {
    reviewerName : Text;
    rating : Nat;
    reviewText : Text;
    date : Nat;
  };

  type ContactMessage = {
    name : Text;
    phone : Text;
    message : Text;
    timestamp : Nat;
  };

  let menuItems = Map.empty<Text, MenuItem>();
  let reviews = List.empty<Review>();
  let contactMessages = List.empty<ContactMessage>();

  public shared ({ caller }) func addContactMessage(name : Text, phone : Text, message : Text) : async () {
    let entry = {
      name;
      phone;
      message;
      timestamp = 0;
    };

    contactMessages.add(entry);
  };

  public query ({ caller }) func getAllMenuItems() : async [MenuItem] {
    menuItems.values().toArray();
  };

  public query ({ caller }) func getAllReviews() : async [Review] {
    reviews.toArray();
  };

  public query ({ caller }) func getAllContactMessages() : async [ContactMessage] {
    contactMessages.toArray();
  };

  public shared ({ caller }) func initializeDefaults() : async () {
    if (menuItems.isEmpty()) {
      let defaultMenuItems = [
        {
          name = "Chole Bhature";
          description = "Spicy chickpea curry with fluffy fried bread";
          priceINR = 120;
          category = "Main";
        },
        {
          name = "Lassi";
          description = "Traditional Punjabi sweet yogurt drink";
          priceINR = 50;
          category = "Beverage";
        },
        {
          name = "Paneer Bhature";
          description = "Fried bread stuffed with cottage cheese";
          priceINR = 140;
          category = "Main";
        },
        {
          name = "Jeera Rice";
          description = "Basmati rice infused with cumin seeds";
          priceINR = 90;
          category = "Side";
        },
        {
          name = "Aloo Chaat";
          description = "Spiced potato and chickpea salad";
          priceINR = 60;
          category = "Snacks";
        },
      ];

      for (item in defaultMenuItems.values()) {
        menuItems.add(item.name, item);
      };
    };

    if (reviews.isEmpty()) {
      let sampleReviews = [
        {
          reviewerName = "Amit Sharma";
          rating = 5;
          reviewText = "Best chole bhature in town! Absolutely delicious.";
          date = 0;
        },
        {
          reviewerName = "Priya Singh";
          rating = 4;
          reviewText = "Lassi was outstanding, loved the food overall.";
          date = 0;
        },
        {
          reviewerName = "Rohan Mehta";
          rating = 5;
          reviewText = "Great taste and quick service. Highly recommend!";
          date = 0;
        },
        {
          reviewerName = "Neha Gupta";
          rating = 4;
          reviewText = "Amazing experience, will visit again.";
          date = 0;
        },
      ];

      for (review in sampleReviews.values()) {
        reviews.add(review);
      };
    };
  };
};
