import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface RatingProps {
  rating: number;
  size?: number;
  showNumber?: boolean;
}

export const Rating: React.FC<RatingProps> = ({ rating, size = 16, showNumber = true }) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  return (
    <View style={styles.container}>
      {[...Array(5)].map((_, index) => {
        if (index < fullStars) {
          return <Ionicons key={index} name="star" size={size} color="#FFC107" />;
        } else if (index === fullStars && hasHalfStar) {
          return <Ionicons key={index} name="star-half" size={size} color="#FFC107" />;
        } else {
          return <Ionicons key={index} name="star-outline" size={size} color="#FFC107" />;
        }
      })}
      {showNumber && (
        <Text style={styles.ratingText}>
          {rating.toFixed(1)}/5
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 4,
  },
});
