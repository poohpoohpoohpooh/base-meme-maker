export type MemeTextColor = "white" | "black" | "base";

export type MemeSettings = {
  topText: string;
  bottomText: string;
  caption: string;
  fontSize: number;
  textColor: MemeTextColor;
  textShadow: boolean;
  showBaseBadge: boolean;
  showBasedLabel: boolean;
};

export type UploadedImage = {
  file: File;
  url: string;
};
