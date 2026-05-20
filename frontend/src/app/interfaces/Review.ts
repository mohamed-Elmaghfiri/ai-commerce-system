interface Review {
  id: number;
  username: string;
  rating: number | null;
  description: string;
  created_at: string | null;
}

export default Review;