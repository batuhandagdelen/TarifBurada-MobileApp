import { View, Text } from "react-native";
import React from "react";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Loading from "./loading";
import RecipeCard from "./recipeCard";
import MasonryList from "@react-native-seoul/masonry-list";
const Recipes = ({ recipes, categories }) => {
  return (
    <View className=" mx-4 space-y-4">
      <Text
        className="font-semibold text-neutral-600"
        style={{ fontSize: hp(3) }}
      >
        Tarifler
      </Text>

      <View>
        {categories.length == 0 || recipes.length == 0 ? (
          <Loading size="large" className="mt-20" />
        ) : (
          <MasonryList
            data={recipes}
            keyExtractor={(item) => item.idMeal}
            numColumns={2}
            onEndReachedThreshold={0.1}
            renderItem={({ item, i }) => (
              <RecipeCard item={item} index={i} />
            )}
          />
        )}
      </View>
    </View>
  );
};

export default Recipes;
