
export default async function Review({ params }: any) {
  console.log(params?.reviewId);

  const products = [{
    id: 1,
    name: "Iphone15",
    price: 70000
  },
  {
    id: 2,
    name: "Iphone16",
    price: 80000
  }, {
    id: 3,
    name: "Mi15",
    price: 30000
  }]

  const reviews: any = {
    1: [
      {
        id: 1,
        reviewer: "John Doe",
        rating: 5,
        comment: "Great phone with amazing performance. Worth every penny!",
        date: "2025-07-29"
      },
      {
        id: 2,
        reviewer: "Jane Smith",
        rating: 4,
        comment: "Really good phone, but a bit expensive compared to other models.",
        date: "2025-07-28"
      },
      {
        id: 3,
        reviewer: "Mike Brown",
        rating: 5,
        comment: "The camera quality is exceptional. Highly recommend it!",
        date: "2025-07-27"
      },
      {
        id: 4,
        reviewer: "Emily Clark",
        rating: 3,
        comment: "It’s okay, but I expected more for the price. Battery life could be better.",
        date: "2025-07-26"
      },
      {
        id: 5,
        reviewer: "Alice Green",
        rating: 4,
        comment: "Great device, but I wish it had a better display resolution.",
        date: "2025-07-25"
      }
    ],
    2: [
      {
        reviewer: "Sam White",
        rating: 5,
        comment: "Fantastic phone, super fast and reliable. Definitely my go-to brand now!",
        date: "2025-07-24"
      },
      {
        reviewer: "Olivia Brown",
        rating: 4,
        comment: "I love the design, but it feels a bit heavy. Still, amazing performance.",
        date: "2025-07-23"
      },
      {
        reviewer: "David Lee",
        rating: 4,
        comment: "Very fast, but the price is on the higher side for what it offers.",
        date: "2025-07-22"
      },
      {
        reviewer: "Sophia Wilson",
        rating: 5,
        comment: "Excellent upgrade from my last phone. The features are amazing.",
        date: "2025-07-21"
      },
      {
        reviewer: "Lucas Turner",
        rating: 3,
        comment: "Solid phone, but I expected more for the cost. The battery drains fast.",
        date: "2025-07-20"
      }
    ],
    3: [
      {
        reviewer: "Robert Johnson",
        rating: 4,
        comment: "Good phone for the price. Performance is decent but could use improvements.",
        date: "2025-07-19"
      },
      {
        reviewer: "Mia Taylor",
        rating: 5,
        comment: "Love it! Great value for money and the camera is surprisingly good!",
        date: "2025-07-18"
      },
      {
        reviewer: "Daniel Lee",
        rating: 4,
        comment: "The phone performs well, but the build quality feels cheap compared to others.",
        date: "2025-07-17"
      },
      {
        reviewer: "Isabella Martin",
        rating: 3,
        comment: "It’s an okay phone, but I was expecting a bit more from the brand.",
        date: "2025-07-16"
      },
      {
        reviewer: "James Harris",
        rating: 4,
        comment: "Good overall, but the display could be brighter for outdoor use.",
        date: "2025-07-15"
      }
    ]
  }


  const Productreviews = reviews[params.productName];
  console.log(Productreviews)
  
  const review = Productreviews.find((r: any) => r.id == params.reviewId)
  console.log("reviews", reviews[params.productName])
  console.log("reviews", review)


  if (review) {
    return (
      <>
        product review details page
        <div >
          reviewer: {review.reviewer},
          rating: {review.rating},
          comment: {review.comment},
          date: {review.date}
        </div>
      </>

    )
  }

  return (<h1>review not found</h1>)
}
