import React from "react";

import * as S from "../styles/ConversationSkeleton";

interface IConversationSkeletonProps {
  count?: number;
}

export const ConversationSkeleton: React.FC<IConversationSkeletonProps> = ({
  count = 5,
}) => {
  return (
    <S.SkeletonContainer>
      {Array.from({ length: count }).map((_, index) => (
        <S.SkeletonItem key={index}>
          <S.SkeletonContent>
            <S.SkeletonInfo>
              <S.SkeletonTitle />
              <S.SkeletonPreview />
            </S.SkeletonInfo>
            <S.SkeletonMeta>
              <S.SkeletonTime />
              <S.SkeletonBadge />
            </S.SkeletonMeta>
          </S.SkeletonContent>
        </S.SkeletonItem>
      ))}
    </S.SkeletonContainer>
  );
};
