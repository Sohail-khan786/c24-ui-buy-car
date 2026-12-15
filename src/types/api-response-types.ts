interface Price {
  display: string;
  icon: string;
  value: number;
}

interface EmiDetails {
  subText: string;
  emiStartingValue: number;
  emiEndingValue: number;
  roiMinOriginal: number;
  icon: string;
  roiMaxOriginal: number;
  tenure: number;
  roiMaxDiscounted: number;
  emiOriginalEndingValue: number;
  roiMinDiscounted: number;
  notAvailableText: string;
  emiOriginalStartingValue: number;
  frequency: string;
  displayText: string;
  cashDownPayment: number;
}

interface CarTag {
  variant: string;
  displayText: string;
  icon: string;
}

interface Media {
  url: string;
  alt: string;
  aspectRatio?: string;
}

interface BusinessTag {
  highlightImage: Media;
  cdpImage: Media;
  desktopMedia: Omit<Media, "aspectRatio">;
  media: Media;
  text: string;
  key: string;
}

interface Odometer {
  display: string;
  value: number;
}

interface Usp {
  text: string;
  bgColor: string[];
  icon: {
    color: string;
    name: string;
  };
  color: string;
}

interface ListingImage {
  label: string;
  mediaType: string;
  altText: string;
  bgRemovedUri: string;
  uri: string;
  config: {
    paddingTop: string;
  };
}

interface CarInfoBadge {
  text: string;
  stroke: boolean;
  variant: string;
}

interface Assurance {
  bgColor: string[];
  isClickable: boolean;
  items: {
    bold: boolean;
    text: string;
    color: string;
  }[];
  media: {
    config: {
      width: string;
    };
    alt: string;
    url: string;
  };
  key: string;
  background: string;
}

export interface CarCardType {
  cityId: number;
  fuelType: string;
  listingPriceV2: Price;
  isWishlisted: boolean;
  videoListingJourney: boolean;
  subtitle: string;
  footerBackground: string;
  variant: string;
  locationId: number;
  emiDetails: EmiDetails;
  appointmentId: string;
  sellerSubType: string;
  year: number;
  listingPrice: Price;
  cdpRelativeUrl: string;
  carTag: CarTag;
  make: string;
  businessTagV2: BusinessTag;
  model: string;
  status: string;
  isEmiPrimary: boolean;
  businessVertical: string;
  odometer: Odometer;
  usp: Usp;
  showWishlistIcon: boolean;
  listingImage: ListingImage;
  carInfoBadges: CarInfoBadge[];
  platformImage: Media;
  carName: string;
  cdpBaseUrl: string;
  assurance: Assurance;
  location: {
    icon: {
      color: string;
      name: string;
    };
    hubName: string;
  };
}

export interface CarSearchSuggestionItem {
  displayTitle: string;
  searchKey: string;
  score: number;
  query: string[];
}
