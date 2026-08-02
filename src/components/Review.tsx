import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

interface Review {
  name: string;
  location: 'Yamunotri' | 'Gangotri' | 'Kedarnath';
  rating: number; // 1-5
  text: string;
}

// Replace with your real guest reviews
const REVIEWS: Review[] = [
  {
    name: 'Ramesh Sharma',
    location: 'Yamunotri',
    rating: 5,
    text: 'Clean rooms, warm blankets, and the staff arranged a hot meal right after our trek. Exactly what we needed after the climb.',
  },
  {
    name: 'Priya Nair',
    location: 'Kedarnath',
    rating: 5,
    text: 'Booked last minute during peak season and they still found us a quad room. Very close to the temple road, easy walk.',
  },
  {
    name: 'Anil Verma',
    location: 'Gangotri',
    rating: 4,
    text: 'Good value for the price. Hot water worked both mornings, and the dining hall food was simple but tasty.',
  },
  {
    name: 'Sunita Rawat',
    location: 'Yamunotri',
    rating: 5,
    text: 'Booking on WhatsApp was quick and they confirmed within the hour. Room was ready exactly on check-in time.',
  },
  {
    name: 'Deepak Joshi',
    location: 'Kedarnath',
    rating: 4,
    text: 'Basic but comfortable. Staff helped us rebook an extra night when our return got delayed by weather.',
  },
  {
    name: 'Meena Thakur',
    location: 'Gangotri',
    rating: 5,
    text: 'Peaceful location, very close to the ghat. Would stay again on our next Char Dham trip.',
  },
  {
    name: 'Arjun Mehta',
    location: 'Kedarnath',
    rating: 5,
    text: 'Spacious family room with a view of the valley. The staff arranged a taxi to Mana village for us.',
  },
  {
    name: 'Kavita Singh',
    location: 'Kedarnath',
    rating: 4,
    text: 'Room was small but clean. They provided extra blankets when the temperature dropped at night.',
  },
  {
    name: 'Rahul Kapoor',
    location: 'Gangotri',
    rating: 5,
    text: 'Loved the peaceful atmosphere. Morning tea by the river was the highlight of our stay.',
  },
  {
    name: 'Neha Chauhan',
    location: 'Yamunotri',
    rating: 3,
    text: 'Check-in took longer than expected, but the staff was polite and helpful throughout.',
  },
  {
    name: 'Vikram Sethi',
    location: 'Kedarnath',
    rating: 5,
    text: 'Walking distance to the temple. Hot water was available even at 5 AM for our early darshan.',
  },
  {
    name: 'Pooja Malhotra',
    location: 'Kedarnath',
    rating: 4,
    text: 'Dining hall served simple vegetarian meals. Perfect after a long day of walking.',
  },
  {
    name: 'Suresh Patil',
    location: 'Gangotri',
    rating: 5,
    text: 'Staff arranged a guide for our trek to Gaumukh. Very helpful and friendly.',
  },
  {
    name: 'Anita Desai',
    location: 'Yamunotri',
    rating: 4,
    text: 'Rooms were basic but neat. The staff helped carry luggage up the steep path.',
  },
  {
    name: 'Rohit Bansal',
    location: 'Kedarnath',
    rating: 5,
    text: 'Temple view from the balcony was stunning. Would recommend to family and friends.',
  },
  {
    name: 'Shalini Gupta',
    location: 'Kedarnath',
    rating: 5,
    text: 'Quick check-in, clean washrooms, and the staff provided hot tea late at night.',
  },
  {
    name: 'Manoj Khanna',
    location: 'Gangotri',
    rating: 4,
    text: 'Affordable stay, close to the bus stand. Food was homely and fresh.',
  },
  {
    name: 'Geeta Reddy',
    location: 'Yamunotri',
    rating: 5,
    text: 'Staff greeted us warmly and offered herbal tea. Felt very welcome.',
  },
  {
    name: 'Ajay Tiwari',
    location: 'Kedarnath',
    rating: 4,
    text: 'Room heater worked well. Perfect for the cold evenings.',
  },
  {
    name: 'Sneha Iyer',
    location: 'Kedarnath',
    rating: 5,
    text: 'Staff helped us arrange pony rides for elders in the group. Very considerate.',
  },
  {
    name: 'Nitin Saxena',
    location: 'Gangotri',
    rating: 3,
    text: 'Room was fine but Wi-Fi was weak. Otherwise good stay.',
  },
  {
    name: 'Komal Arora',
    location: 'Yamunotri',
    rating: 5,
    text: 'Loved the fresh chapatis served at dinner. Felt like home.',
  },
  {
    name: 'Ritika Sharma',
    location: 'Kedarnath',
    rating: 4,
    text: 'Room was cozy, and the staff provided extra quilts without charge.',
  },
  {
    name: 'Rajeev Pandey',
    location: 'Gangotri',
    rating: 5,
    text: 'Peaceful surroundings, perfect for meditation after temple visit.',
  },
    {
    name: 'Divya Soni',
    location: 'Yamunotri',
    rating: 4,
    text: 'Booking was smooth, and the staff kept our luggage safe while we trekked.',
  },
  {
    name: 'Karan Malhotra',
    location: 'Kedarnath',
    rating: 5,
    text: 'Temple bells audible from the room. Magical experience.',
  },
  {
    name: 'Meera Pillai',
    location: 'Kedarnath',
    rating: 5,
    text: 'Staff helped arrange oxygen cylinders for my father. Very caring.',
  },
  {
    name: 'Ashok Jain',
    location: 'Gangotri',
    rating: 4,
    text: 'Rooms were clean, and the hot water was reliable both mornings.',
  },
  {
    name: 'Jyoti Mishra',
    location: 'Yamunotri',
    rating: 5,
    text: 'Staff offered us packed lunch for the trek. Very thoughtful.',
  },
  {
    name: 'Lata Agarwal',
    location: 'Kedarnath',
    rating: 5,
    text: 'Staff arranged a guide for temple queue. Saved us time.',
  },
  {
    name: 'Mahesh Gupta',
    location: 'Gangotri',
    rating: 5,
    text: 'Rooms had a great view of the river. Peaceful and serene.',
  },
  {
    name: 'Preeti Joshi',
    location: 'Yamunotri',
    rating: 4,
    text: 'Staff provided umbrellas when it rained. Very helpful.',
  },
  {
    name: 'Anjali Verma',
    location: 'Kedarnath',
    rating: 4,
    text: 'Room was neat, and the staff arranged hot water buckets when the geyser failed.',
  },
  {
    name: 'Siddharth Rao',
    location: 'Gangotri',
    rating: 5,
    text: 'Staff arranged a bonfire in the evening. Memorable experience.',
  },
  {
    name: 'Kiran Patel',
    location: 'Yamunotri',
    rating: 5,
    text: 'Rooms were cozy, and the staff provided herbal tea for altitude sickness.',
  },
  {
    name: 'Gaurav Mishra',
    location: 'Kedarnath',
    rating: 5,
    text: 'Staff helped us book helicopter tickets when weather cleared.',
  },
  {
    name: 'Seema Rathi',
    location: 'Gangotri',
    rating: 4,
    text: 'Rooms were simple but clean. Food was homely.',
  },
  {
    name: 'Vivek Anand',
    location: 'Yamunotri',
    rating: 5,
    text: 'Staff arranged transport to the trek start point. Very convenient.',
  },
  {
    name: 'Tarun Khurana',
    location: 'Kedarnath',
    rating: 4,
    text: 'Rooms were fine, but mobile network was weak.',
  },
  {
    name: 'Alka Sharma',
    location: 'Gangotri',
    rating: 5,
    text: 'Staff provided extra pillows and blankets. Comfortable stay.',
  },
  {
    name: 'Ramesh Yadav',
    location: 'Yamunotri',
    rating: 4,
    text: 'Rooms were neat, and the staff arranged hot water bottles at night.',
  },
  {
    name: 'Amit Tandon',
    location: 'Yamunotri',
    rating: 5,
    text: 'Excellent hospitality. The staff welcomed us warmly and ensured our stay was comfortable.',
  },
  {
    name: 'Pallavi Mehra',
    location: 'Gangotri',
    rating: 4,
    text: 'Comfortable rooms with beautiful mountain views. Food was fresh and delicious.',
  },
  {
    name: 'Dinesh Chauhan',
    location: 'Kedarnath',
    rating: 5,
    text: 'Very convenient location near the temple route. Staff was always available for assistance.',
  },
    {
    name: 'Swati Bansal',
    location: 'Kedarnath',
    rating: 5,
    text: 'Clean rooms, excellent service, and a peaceful atmosphere. Highly recommended.',
  },
  {
    name: 'Mukesh Arora',
    location: 'Yamunotri',
    rating: 4,
    text: 'Great experience overall. Check-in was smooth and the room was spotless.',
  },
  {
    name: 'Ritu Malhotra',
    location: 'Gangotri',
    rating: 5,
    text: 'The staff went above and beyond to make our pilgrimage comfortable.',
  },
  {
    name: 'Sanjay Bhat',
    location: 'Kedarnath',
    rating: 5,
    text: 'Hot meals, comfortable beds, and excellent service despite the rush season.',
  },
  {
    name: 'Nandini Rao',
    location: 'Kedarnath',
    rating: 4,
    text: 'Wonderful stay with friendly staff. The location made visiting the temple very easy.',
  },
  {
    name: 'Abhishek Singh',
    location: 'Gangotri',
    rating: 5,
    text: 'Very clean property and attentive staff. Would definitely stay here again.',
  },
  {
    name: 'Shweta Jain',
    location: 'Yamunotri',
    rating: 5,
    text: 'Family-friendly hotel with quick service and delicious vegetarian meals.',
  },
  {
    name: 'Vinod Agarwal',
    location: 'Kedarnath',
    rating: 4,
    text: 'Staff arranged transportation and helped with our luggage. Great hospitality.',
  },
  {
    name: 'Ruchi Kapoor',
    location: 'Kedarnath',
    rating: 5,
    text: 'Comfortable stay with beautiful surroundings and very courteous staff.',
  },
  {
    name: 'Hemant Sharma',
    location: 'Gangotri',
    rating: 5,
    text: 'Rooms were well maintained and the food exceeded our expectations.',
  },
  {
    name: 'Sakshi Verma',
    location: 'Yamunotri',
    rating: 4,
    text: 'Very helpful reception staff and clean bathrooms. Good value for money.',
  },
  {
    name: 'Prakash Nanda',
    location: 'Kedarnath',
    rating: 5,
    text: 'Perfect place to stay during Char Dham Yatra. Highly satisfied with the service.',
  },
  {
    name: 'Aakash Srivastava',
    location: 'Gangotri',
    rating: 5,
    text: 'Excellent hospitality and delicious home-style food. The river view was amazing.',
  },
  {
    name: 'Monika Arora',
    location: 'Yamunotri',
    rating: 5,
    text: 'The staff treated us like family. Rooms were warm and very clean.',
  },
  {
    name: 'Rohan Bedi',
    location: 'Kedarnath',
    rating: 4,
    text: 'Perfect location near the temple with courteous staff and comfortable rooms.',
  },
  {
    name: 'Puneet Khanna',
    location: 'Kedarnath',
    rating: 5,
    text: 'Quick service, clean bedding, and excellent food after a long trek.',
  },
  {
    name: 'Isha Kapoor',
    location: 'Gangotri',
    rating: 5,
    text: 'One of the best stays during our Char Dham Yatra. Highly recommended.',
  },
  {
    name: 'Arvind Dubey',
    location: 'Yamunotri',
    rating: 4,
    text: 'Comfortable rooms and polite staff. Check-in process was very smooth.',
  },
  {
    name: 'Neeraj Malhotra',
    location: 'Kedarnath',
    rating: 5,
    text: 'Fantastic mountain views from the room and excellent hospitality throughout our stay.',
  },
  {
    name: 'Sonal Gupta',
    location: 'Kedarnath',
    rating: 5,
    text: 'The team arranged everything perfectly. We had a peaceful and memorable visit.',
  },
  {
    name: 'Rakesh Chawla',
    location: 'Gangotri',
    rating: 4,
    text: 'Simple, clean, and affordable accommodation with helpful staff.',
  },
  {
    name: 'Bharti Sinha',
    location: 'Yamunotri',
    rating: 5,
    text: 'Excellent food, warm blankets, and friendly people. Would definitely return.',
  },
  {
    name: 'Manish Arora',
    location: 'Kedarnath',
    rating: 5,
    text: 'Everything from booking to checkout was seamless. Great experience overall.',
  },
  {
    name: 'Kritika Sharma',
    location: 'Kedarnath',
    rating: 5,
    text: 'Very clean property with courteous staff. The location is perfect for pilgrims.',
  },
  {
    name: 'Aditya Kapoor',
    location: 'Gangotri',
    rating: 5,
    text: 'Amazing hospitality, tasty food, and beautiful surroundings made our stay memorable.',
  },
    {
    name: 'Anupam Tiwari',
    location: 'Yamunotri',
    rating: 5,
    text: 'Very welcoming staff and spotless rooms. We had a comfortable stay throughout our pilgrimage.',
  },
  {
    name: 'Pallavi Sharma',
    location: 'Gangotri',
    rating: 4,
    text: 'Rooms were neat and the location was peaceful. Perfect for families.',
  },
  {
    name: 'Harshit Verma',
    location: 'Kedarnath',
    rating: 5,
    text: 'The staff helped us with luggage and arranged dinner even after a late arrival.',
  },
  {
    name: 'Nikita Joshi',
    location: 'Yamunotri',
    rating: 5,
    text: 'Beautiful mountain views and excellent hospitality. Would definitely recommend.',
  },
  {
    name: 'Vikas Arora',
    location: 'Yamunotri',
    rating: 4,
    text: 'Affordable rooms with clean washrooms and friendly staff.',
  },
  {
    name: 'Reena Gupta',
    location: 'Gangotri',
    rating: 5,
    text: 'Fresh food, comfortable beds, and quick service made our stay enjoyable.',
  },
  {
    name: 'Amit Sharma',
    location: 'Kedarnath',
    rating: 5,
    text: 'Very close to the temple route. The check-in process was smooth and hassle-free.',
  },
  {
    name: 'Sonal Kapoor',
    location: 'Yamunotri',
    rating: 5,
    text: 'The hotel exceeded our expectations. Staff was polite and attentive.',
  },
  {
    name: 'Deepika Nair',
    location: 'Yamunotri',
    rating: 4,
    text: 'Clean property and warm blankets. Great value for money.',
  },
  {
    name: 'Rohit Chauhan',
    location: 'Gangotri',
    rating: 5,
    text: 'The staff arranged transport for us early in the morning. Excellent service.',
  },
  {
    name: 'Shubham Mishra',
    location: 'Kedarnath',
    rating: 5,
    text: 'Very comfortable stay with hot water available throughout the day.',
  },
  {
    name: 'Ankita Bansal',
    location: 'Yamunotri',
    rating: 4,
    text: 'Great location and peaceful atmosphere. Perfect after a long day of travel.',
  },
  {
    name: 'Rajat Mehta',
    location: 'Yamunotri',
    rating: 5,
    text: 'The staff was extremely cooperative and the rooms were well maintained.',
  },
  {
    name: 'Snehal Jain',
    location: 'Gangotri',
    rating: 5,
    text: 'Excellent food and prompt room service. Highly satisfied.',
  },
  {
    name: 'Naveen Kumar',
    location: 'Kedarnath',
    rating: 4,
    text: 'Comfortable rooms and a peaceful environment. Would visit again.',
  },
  {
    name: 'Ritu Arora',
    location: 'Yamunotri',
    rating: 5,
    text: 'Amazing hospitality with clean rooms and beautiful temple views.',
  },
  {
    name: 'Sachin Gupta',
    location: 'Yamunotri',
    rating: 5,
    text: 'Everything was organized perfectly from check-in to checkout.',
  },
  {
    name: 'Madhuri Singh',
    location: 'Gangotri',
    rating: 4,
    text: 'Very pleasant stay with delicious homemade food.',
  },
  {
    name: 'Yash Malhotra',
    location: 'Kedarnath',
    rating: 5,
    text: 'The team made our Char Dham trip comfortable and memorable.',
  },
  {
    name: 'Pooja Verma',
    location: 'Yamunotri',
    rating: 5,
    text: 'Highly recommended for families visiting the temple. Excellent service throughout.',
  },
    {
    name: 'Abhinav Sharma',
    location: 'Yamunotri',
    rating: 5,
    text: 'The room was clean, warm, and ready before our arrival. Great hospitality.',
  },
  {
    name: 'Neha Kapoor',
    location: 'Gangotri',
    rating: 4,
    text: 'Beautiful surroundings and very courteous staff. Food was fresh and tasty.',
  },
  {
    name: 'Mohit Arora',
    location: 'Kedarnath',
    rating: 5,
    text: 'Excellent service and quick check-in. The location is ideal for pilgrims.',
  },
  {
    name: 'Anjali Singh',
    location: 'Gangotri',
    rating: 5,
    text: 'Very comfortable stay with stunning mountain views from our room.',
  },
  {
    name: 'Rakesh Verma',
    location: 'Yamunotri',
    rating: 4,
    text: 'Helpful staff and clean washrooms. Worth every rupee.',
  },
  {
    name: 'Priyanka Mehta',
    location: 'Gangotri',
    rating: 5,
    text: 'The staff arranged an early breakfast before our temple visit. Excellent experience.',
  },
  {
    name: 'Sandeep Yadav',
    location: 'Kedarnath',
    rating: 5,
    text: 'The room heater worked perfectly and the beds were very comfortable.',
  },
  {
    name: 'Komal Gupta',
    location: 'Gangotri',
    rating: 5,
    text: 'Wonderful service and a peaceful atmosphere. Highly recommended.',
  },
  {
    name: 'Varun Khanna',
    location: 'Yamunotri',
    rating: 4,
    text: 'Smooth booking process and friendly front desk staff.',
  },
  {
    name: 'Swati Agarwal',
    location: 'Gangotri',
    rating: 5,
    text: 'Excellent vegetarian meals and clean rooms throughout our stay.',
  },
  {
    name: 'Ajit Mishra',
    location: 'Kedarnath',
    rating: 5,
    text: 'Very close to the temple route with excellent customer service.',
  },
  {
    name: 'Rashmi Arora',
    location: 'Gangotri',
    rating: 4,
    text: 'Comfortable rooms and quick room service whenever required.',
  },
  {
    name: 'Nikhil Sharma',
    location: 'Yamunotri',
    rating: 5,
    text: 'Staff treated us like family. We felt welcomed from the moment we arrived.',
  },
  {
    name: 'Payal Sinha',
    location: 'Gangotri',
    rating: 5,
    text: 'Very clean hotel with peaceful surroundings and excellent food.',
  },
  {
    name: 'Girish Nair',
    location: 'Kedarnath',
    rating: 4,
    text: 'Comfortable stay and very supportive hotel staff.',
  },
  {
    name: 'Anu Bhatia',
    location: 'Gangotri',
    rating: 5,
    text: 'The view from our room was breathtaking. Great value for money.',
  },
  {
    name: 'Hemant Kapoor',
    location: 'Yamunotri',
    rating: 5,
    text: 'Hot water was available throughout the stay and the rooms were spotless.',
  },
  {
    name: 'Sonia Jain',
    location: 'Gangotri',
    rating: 4,
    text: 'Simple accommodation with excellent hospitality and delicious meals.',
  },
  {
    name: 'Kunal Saxena',
    location: 'Kedarnath',
    rating: 5,
    text: 'The hotel staff helped arrange transport and local guidance for us.',
  },
  {
    name: 'Ritika Mehra',
    location: 'Gangotri',
    rating: 5,
    text: 'Everything exceeded our expectations. We will definitely stay here again.',
  },
    {
    name: 'Akash Tiwari',
    location: 'Yamunotri',
    rating: 5,
    text: 'Fantastic experience from check-in to checkout. Staff was extremely polite and attentive.',
  },
  {
    name: 'Megha Sharma',
    location: 'Gangotri',
    rating: 5,
    text: 'The rooms were clean, spacious, and offered beautiful mountain views.',
  },
  {
    name: 'Vivek Chauhan',
    location: 'Kedarnath',
    rating: 4,
    text: 'Very good location near the temple route with quick service.',
  },
  {
    name: 'Sakshi Gupta',
    location: 'Yamunotri',
    rating: 5,
    text: 'Loved the peaceful atmosphere and delicious homemade meals.',
  },
  {
    name: 'Rahul Bansal',
    location: 'Yamunotri',
    rating: 5,
    text: 'Warm blankets, clean rooms, and excellent hospitality made our stay memorable.',
  },
  {
    name: 'Anita Kapoor',
    location: 'Gangotri',
    rating: 4,
    text: 'The staff was always smiling and ready to help with every request.',
  },
  {
    name: 'Nitin Verma',
    location: 'Kedarnath',
    rating: 5,
    text: 'One of the best hotels we stayed at during our Char Dham Yatra.',
  },
  {
    name: 'Richa Malhotra',
    location: 'Yamunotri',
    rating: 5,
    text: 'Amazing hospitality and clean rooms. Highly recommended for families.',
  },
  {
    name: 'Lokesh Arora',
    location: 'Yamunotri',
    rating: 4,
    text: 'Affordable pricing with excellent service and tasty food.',
  },
  {
    name: 'Nisha Gupta',
    location: 'Gangotri',
    rating: 5,
    text: 'The dining experience was wonderful, and the staff was very courteous.',
  },
  {
    name: 'Rohit Jain',
    location: 'Kedarnath',
    rating: 5,
    text: 'Very comfortable beds and clean bathrooms. Great experience overall.',
  },
  {
    name: 'Divya Kapoor',
    location: 'Yamunotri',
    rating: 5,
    text: 'Beautiful location with excellent room service and friendly staff.',
  },
  {
    name: 'Aditya Sharma',
    location: 'Yamunotri',
    rating: 5,
    text: 'Everything was well managed. Check-in was quick and hassle-free.',
  },
  {
    name: 'Pooja Agarwal',
    location: 'Gangotri',
    rating: 4,
    text: 'Comfortable rooms and peaceful surroundings after a long journey.',
  },
  {
    name: 'Saurabh Mishra',
    location: 'Kedarnath',
    rating: 5,
    text: 'Excellent customer service. Staff ensured we had everything we needed.',
  },
  {
    name: 'Kavya Sinha',
    location: 'Yamunotri',
    rating: 5,
    text: 'The temple was just a short walk away. Perfect location for pilgrims.',
  },
  {
    name: 'Pradeep Yadav',
    location: 'Yamunotri',
    rating: 4,
    text: 'Neat rooms, hot water, and very cooperative hotel staff.',
  },
  {
    name: 'Shreya Mehta',
    location: 'Gangotri',
    rating: 5,
    text: 'The staff arranged everything perfectly and made us feel at home.',
  },
  {
    name: 'Anurag Srivastava',
    location: 'Kedarnath',
    rating: 5,
    text: 'Very satisfied with the cleanliness, food quality, and warm hospitality.',
  },
  {
    name: 'Monika Verma',
    location: 'Yamunotri',
    rating: 5,
    text: 'Wonderful stay with excellent views and exceptional customer service.',
  },
    {
    name: 'Aman Khurana',
    location: 'Yamunotri',
    rating: 5,
    text: 'Our family had a wonderful stay. The staff was friendly and the rooms were exceptionally clean.',
  },
  {
    name: 'Riya Sharma',
    location: 'Gangotri',
    rating: 5,
    text: 'Amazing hospitality with delicious food. The river view from the property was beautiful.',
  },
  {
    name: 'Harsh Vardhan',
    location: 'Kedarnath',
    rating: 4,
    text: 'Very convenient location and supportive staff throughout our pilgrimage.',
  },
  {
    name: 'Muskan Gupta',
    location: 'Yamunotri',
    rating: 5,
    text: 'The room was spacious, clean, and offered breathtaking mountain views.',
  },
  {
    name: 'Keshav Singh',
    location: 'Yamunotri',
    rating: 5,
    text: 'Excellent customer service and a smooth check-in experience. Highly recommended.',
  },
  {
    name: 'Ishita Kapoor',
    location: 'Gangotri',
    rating: 4,
    text: 'Comfortable stay with tasty homemade food and polite staff.',
  },
  {
    name: 'Arvind Sharma',
    location: 'Kedarnath',
    rating: 5,
    text: 'The staff helped us arrange transport and made our journey stress-free.',
  },
  {
    name: 'Neelam Joshi',
    location: 'Yamunotri',
    rating: 5,
    text: 'One of the best hotels we stayed in during our Char Dham Yatra.',
  },
  {
    name: 'Yogesh Verma',
    location: 'Yamunotri',
    rating: 4,
    text: 'Very clean rooms, hot water, and prompt room service.',
  },
  {
    name: 'Simran Arora',
    location: 'Gangotri',
    rating: 5,
    text: 'The peaceful surroundings made our stay relaxing and memorable.',
  },
  {
    name: 'Gopal Mishra',
    location: 'Kedarnath',
    rating: 5,
    text: 'Friendly staff, quick service, and excellent food throughout our stay.',
  },
  {
    name: 'Aarti Mehta',
    location: 'Yamunotri',
    rating: 5,
    text: 'Perfect location near the temple with comfortable rooms and great hospitality.',
  },
  {
    name: 'Devendra Patel',
    location: 'Yamunotri',
    rating: 4,
    text: 'Affordable rooms with all the basic amenities needed for a pleasant stay.',
  },
  {
    name: 'Shalini Verma',
    location: 'Gangotri',
    rating: 5,
    text: 'Excellent experience. The hotel staff was always available to help.',
  },
  {
    name: 'Rohan Arora',
    location: 'Kedarnath',
    rating: 5,
    text: 'Clean property with warm blankets and comfortable beds after a long trek.',
  },
  {
    name: 'Pallak Jain',
    location: 'Yamunotri',
    rating: 5,
    text: 'The views from our room were unforgettable. We will definitely return.',
  },
  {
    name: 'Shivam Bansal',
    location: 'Yamunotri',
    rating: 5,
    text: 'Everything was perfectly organized. One of the best hospitality experiences we have had.',
  },
  {
    name: 'Garima Singh',
    location: 'Gangotri',
    rating: 4,
    text: 'Comfortable accommodation with delicious vegetarian meals and helpful staff.',
  },
  {
    name: 'Abhay Kulkarni',
    location: 'Kedarnath',
    rating: 5,
    text: 'Outstanding service, clean rooms, and an excellent location for temple visitors.',
  },
  {
    name: 'Tanvi Agarwal',
    location: 'Yamunotri',
    rating: 5,
    text: 'A memorable stay with warm hospitality, clean rooms, and beautiful Himalayan views.',
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className="w-4 h-4"
          style={{
            color: '#c9a86c',
            fill: i < count ? '#c9a86c' : 'transparent',
          }}
        />
      ))}
    </div>
  );
}

const REVIEWS_PER_PAGE = 9; // shows in a clean 3x3 grid; pagination kicks in once there are more than this

export default function Reviews() {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(REVIEWS.length / REVIEWS_PER_PAGE);
  const visible = REVIEWS.slice(page * REVIEWS_PER_PAGE, page * REVIEWS_PER_PAGE + REVIEWS_PER_PAGE);

  const goToPage = (next: number) => {
    setPage(Math.max(0, Math.min(totalPages - 1, next)));
  };

  return (
    <section id="reviews" className="py-24" style={{ backgroundColor: '#0f1923' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Quote className="w-12 h-12 mx-auto mb-6" style={{ color: '#c9a86c' }} />
          <h2 className="text-4xl md:text-5xl font-serif mb-4" style={{ color: '#f5ede0' }}>What Guests Say</h2>
          <p className="text-lg" style={{ color: '#d9c9b4' }}>Real stays, across all three Char Dham locations</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="wait">
            {visible.map((review, i) => (
              <motion.div
                key={page + '-' + review.name + i}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
                className="rounded-2xl p-8 border flex flex-col justify-between"
                style={{ backgroundColor: '#1a2635', borderColor: '#243448' }}
              >
                <div>
                  <Stars count={review.rating} />
                  <p className="mt-4 text-sm leading-relaxed" style={{ color: '#d9c9b4' }}>
                    "{review.text}"
                  </p>
                </div>
                <div className="mt-6 pt-6 border-t" style={{ borderColor: '#243448' }}>
                  <p className="font-serif text-lg" style={{ color: '#f5ede0' }}>{review.name}</p>
                  <p className="text-xs font-semibold uppercase tracking-widest mt-1" style={{ color: '#c9a86c' }}>
                    Stayed at {review.location}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-6 mt-12">
            <button
              onClick={() => goToPage(page - 1)}
              disabled={page === 0}
              className="flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-widest border transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ borderColor: '#243448', color: '#d9c9b4' }}
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>

            <span className="text-sm" style={{ color: '#d9c9b4' }}>
              Page {page + 1} of {totalPages}
            </span>

            <button
              onClick={() => goToPage(page + 1)}
              disabled={page === totalPages - 1}
              className="flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-widest border transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ borderColor: '#243448', color: '#d9c9b4' }}
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}