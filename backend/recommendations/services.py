import pandas as pd
from sklearn.metrics.pairwise import cosine_similarity

from wishlist.models import Wishlist


def get_recommended_product_ids(user_id, top_n=5):
    wishlist_data = Wishlist.objects.values(
        "user_id",
        "product_id"
    )

    df = pd.DataFrame(list(wishlist_data))

    if df.empty:
        return []

    matrix = pd.crosstab(
        df["user_id"],
        df["product_id"]
    )

    print("User-product matrix:")
    print(matrix)

    if user_id not in matrix.index:
        return []

    similarity_matrix = cosine_similarity(matrix)

    similarity_df = pd.DataFrame(
        similarity_matrix,
        index=matrix.index,
        columns=matrix.index
    )

    print("Similarity matrix:")
    print(similarity_df)

    similar_users = similarity_df[user_id] \
        .sort_values(ascending=False)

    similar_users = similar_users.drop(user_id)

    user_products = set(
        df[df["user_id"] == user_id]["product_id"]
    )

    recommendations = []

    for similar_user_id in similar_users.index:

        similarity_score = similar_users[similar_user_id]

        if similarity_score < 0.3:
            continue

        similar_user_products = set(
            df[df["user_id"] == similar_user_id]["product_id"]
        )

        new_products = similar_user_products - user_products

        for product_id in new_products:
            if product_id not in recommendations:
                recommendations.append(product_id)

        if len(recommendations) >= top_n:
            break

    return recommendations[:top_n]