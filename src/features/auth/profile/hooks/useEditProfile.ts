import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { firestoreService } from "../../../../services/firebase/firestoreService";
import { leadService } from "../../../../services/firebase/leadService";
import { useAuthState } from "../../../../stores/useFirebaseAuthState";
import type { IEditProfileForm } from "../types/profile";

const profileSchema = z.object({
  firstName: z.string().min(1, "profile.editProfile.errors.firstNameRequired"),
  lastName: z.string().optional(),
  email: z.string().email("profile.editProfile.errors.invalidEmail").optional(),
  birthDate: z.string().optional(),
  gender: z.string().optional(),
});

export const useEditProfile = () => {
  const { user } = useAuthState();

  const {
    control,
    handleSubmit: handleSubmitProfile,
    formState: { errors },
    setValue,
    watch,
  } = useForm<IEditProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      birthDate: "",
      gender: "male",
    },
  });

  useEffect(() => {
    const loadGender = async () => {
      if (!user?.id) return;

      const existingGender = control._formValues.gender;
      if (existingGender && existingGender !== "male") {
        return;
      }

      try {
        const userData = await firestoreService.getUserProfile(user.id);
        let genderValue: string | undefined;

        if (userData?.gender) {
          genderValue = userData.gender;
        } else if (userData?.quizData?.responses?.gender) {
          genderValue = userData.quizData.responses.gender;
        } else if (userData?.appId) {
          const leadData = await leadService.getLeadByAppId(userData.appId);
          if (leadData?.quizResponses?.gender) {
            genderValue = leadData.quizResponses.gender;
          }
        }

        if (!genderValue && userData?.email) {
          const leadData = await leadService.getLeadByEmail(userData.email);
          if (leadData?.quizResponses?.gender) {
            genderValue = leadData.quizResponses.gender;
          }
        }

        if (genderValue) {
          setValue("gender", genderValue);
        } else if (!existingGender || existingGender === "male") {
          setValue("gender", "male");
        }
      } catch {}
    };

    if (user) {
      const [firstName, ...lastNameParts] = user.name.split(" ");
      setValue("firstName", firstName);
      setValue("lastName", lastNameParts.join(" "));
      setValue("email", user.email);
      if (user.birth_day && user.birth_month && user.birth_year) {
        setValue(
          "birthDate",
          `${user.birth_day}/${user.birth_month}/${user.birth_year}`
        );
      }
      loadGender();
    }
  }, [user, setValue, control._formValues.gender]);

  const onSubmitProfile = async (data: IEditProfileForm) => {
    if (!user?.id) return;

    try {
      const updates: Partial<typeof data> = {};
      if (data.gender) {
        updates.gender = data.gender;
      }
      if (Object.keys(updates).length > 0) {
        await firestoreService.updateUserProfile(user.id, updates);
      }
    } catch (error) {
      console.error("Error updating profile:", error);
    }
  };

  return {
    control,
    errors,
    isLoadingProfile: false,
    handleSubmitProfile,
    onSubmitProfile,
    setValue,
  };
};
