import React from 'react';

const filterCategories = {
  accessibility: [
    'Accessible parking',
    'Bathroom emergency pull cord',
    'Higher level toilet',
    'Low bathroom sink',
    'Property is wheel chair accessible',
    'Rooms/Facilities for Disabled',
    'Toilet with grab rails'
  ],
  activities: [
    'Aerobics', 'Bike tours', 'Bowling', 'Canoeing', 'Cooking class', 'Cycling', 'Darts',
    'Diving', 'Fishing', 'Game room', 'Golf Course (within 2 miles)', 'Happy hour',
    'Horseback riding', 'Indoor play area', 'Live sports events (broadcast)', 'Minigolf',
    'Ski pass vendor', 'Skiing', 'Snorkeling', 'Squash', 'Table tennis',
    'Temporary art galleries', 'Tennis court', 'Themed dinner nights', 'Ticket service',
    'Tour or class about local culture', 'Walking tours', 'Water park', 'Windsurfing'
  ],
  businessFeatures: [
    'Business center', 'Meeting/Banquet Facilities'
  ],
  cleaningServices: [
    'Dry cleaning', 'Hypoallergenic room available', 'Ironing service', 'Laundry', 'Trouser press'
  ],
  electronics: [
    'Board games/puzzles', 'Library', 'Live music/performance', 'Movie nights', 'Nightclub/DJ'
  ],
  entertainment: [
    'Baby sitting', 'Book/DVD/Music library for children', 'Children television networks',
    "Kids' club", "Kids' outdoor play equipment", 'Playground'
  ],
  foodDrink: [
    'Bar', 'Bottle of water', 'Breakfast', 'Breakfast in the room', 'Chocolate/Cookies',
    'Fruits', 'Kid meals', 'Kid-friendly buffet', 'Packed Lunches', 'Pool bar', 'Restaurant',
    'Room service', 'Snack bar', 'Special Diet Menus (on request)', 'Vending Machine (drinks)',
    'Wine/Champagne'
  ],
  freebies: [
    'All Inclusive', 'Free Breakfast', 'Free Parking', 'Free WiFi'
  ],
  general: [
    'ATM on site', 'Bridal Suite', 'Currency exchange', 'Designated smoking area',
    'Minimarket on site', 'Non-smoking rooms', 'Pool towels', 'Shoeshine', 'Shops (on site)',
    'Sun loungers or beach chairs', 'Sun umbrellas', 'Viproom facilities'
  ],
  hvac: [
    'Air conditioning', 'Heating'
  ],
  outdoor: [
    'Beach', 'Beachfront', 'Garden', 'Picnic area', 'Pool with view', 'Private beach area',
    'Sun terrace', 'Terrace'
  ],
  reception: [
    '24-hour front desk', 'Concierge desk', 'Tour Desk'
  ],
  roomAmenities: [
    'Outdoor furniture', 'Shared lounge/TV area', 'Soundproof-rooms'
  ],
  safety: [
    'Baggage Storage', 'Lockers', 'Safe'
  ],
  transportation: [
    'Airport Shuttle (surcharge)', 'Car rental', 'Electric vehicle charging station',
    'Secured parking', 'Shuttle Service', 'Shuttle Service (free)', 'Shuttle Service (surcharge)',
    'Street parking'
  ],
  wellness: [
    'Back massage', 'Beauty Services', 'Body scrub', 'Body Treatments', 'Body wrap',
    'Couples massage', 'Facial treatments', 'Family Rooms', 'Fitness', 'Fitness Center',
    'Fitness classes', 'Fitness/spa locker rooms', 'Foot bath', 'Foot massage',
    'Full body massage', 'Hair treatments', 'Hand massage', 'Head massage', 'Heated pool',
    'Infinity pool', 'Light therapy', 'Make up services', 'Manicure', 'Massage',
    'Massage chair', 'Neck massage', 'Outdoor Swimming Pool (all year)', 'Pedicure',
    'Personal trainer', 'Sauna', 'Spa & Wellness Centre', 'Spa Facilities',
    'Spa lounge/relaxation area', 'Spa/wellness packages', 'Steam room', 'Waxing services',
    'Yoga classes'
  ]
};

export function FilterPanel({ type = 'hotel' }) {
  return (
    <div className="h-[calc(100vh-350px)] overflow-y-auto pr-2">
      <div className="space-y-4">
        {/* Price Range */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-gray-900">Price Range</h3>
              <button className="text-sm text-emerald-600 hover:text-emerald-700 font-medium">
                Reset Filters
              </button>
            </div>
            
            {/* Price Labels Above Slider */}
            <div className="flex justify-between mb-2">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                  $0
                </div>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-16 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                  $20,000
                </div>
              </div>
            </div>

            {/* Price Slider */}
            <div className="relative pt-2 pb-2">
              <div className="relative h-1.5 bg-gray-200 rounded-full">
                <div className="absolute h-1.5 bg-emerald-500 rounded-full" style={{ left: '0%', right: '0%' }}></div>
                <div className="absolute w-5 h-5 bg-white border-4 border-emerald-500 rounded-full shadow-md -top-1.5 cursor-pointer" style={{ left: '0%' }}></div>
                <div className="absolute w-5 h-5 bg-white border-4 border-emerald-500 rounded-full shadow-md -top-1.5 cursor-pointer" style={{ right: '0%' }}></div>
              </div>
            </div>

            {/* Price Range Display */}
            <div className="flex justify-center mt-4 text-base font-semibold text-emerald-600">
              <span>$0 - $20,000</span>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-4 pb-3 border-b-2 border-emerald-500">Features</h3>
            
            <div className="space-y-3">
              <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                <input 
                  type="checkbox" 
                  className="w-5 h-5 rounded border-2 border-emerald-500 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                />
                <span className="text-sm text-gray-700 font-medium">Select All Features</span>
              </label>
            </div>
          </div>
        </div>

        {/* Accessibility */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Accessibility</h3>
            
            <div className="space-y-2">
              {filterCategories.accessibility.map((item, index) => (
                <label key={index} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input 
                    type="checkbox" 
                    className="w-5 h-5 rounded border-2 border-emerald-500 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  />
                  <span className="text-sm text-gray-700">{item}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Activities */}
        {type === 'activity' && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 mb-4">Activities</h3>
              
              <div className="space-y-2">
                {filterCategories.activities.map((item, index) => (
                  <label key={index} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input 
                      type="checkbox" 
                      className="w-5 h-5 rounded border-2 border-emerald-500 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                    />
                    <span className="text-sm text-gray-700">{item}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Business Features */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Business Features</h3>
            
            <div className="space-y-2">
              {filterCategories.businessFeatures.map((item, index) => (
                <label key={index} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input 
                    type="checkbox" 
                    className="w-5 h-5 rounded border-2 border-emerald-500 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  />
                  <span className="text-sm text-gray-700">{item}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Cleaning services */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Cleaning services</h3>
            
            <div className="space-y-2">
              {filterCategories.cleaningServices.map((item, index) => (
                <label key={index} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input 
                    type="checkbox" 
                    className="w-5 h-5 rounded border-2 border-emerald-500 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  />
                  <span className="text-sm text-gray-700">{item}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Electronics & Entertainment */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Electronics & Entertainment</h3>
            
            <div className="space-y-2">
              {filterCategories.electronics.map((item, index) => (
                <label key={index} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input 
                    type="checkbox" 
                    className="w-5 h-5 rounded border-2 border-emerald-500 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  />
                  <span className="text-sm text-gray-700">{item}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Entertainment and family services */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Entertainment and family services</h3>
            
            <div className="space-y-2">
              {filterCategories.entertainment.map((item, index) => (
                <label key={index} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input 
                    type="checkbox" 
                    className="w-5 h-5 rounded border-2 border-emerald-500 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  />
                  <span className="text-sm text-gray-700">{item}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Food & Drink */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Food & Drink</h3>
            
            <div className="space-y-2">
              {filterCategories.foodDrink.map((item, index) => (
                <label key={index} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input 
                    type="checkbox" 
                    className="w-5 h-5 rounded border-2 border-emerald-500 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  />
                  <span className="text-sm text-gray-700">{item}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Freebies */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Freebies</h3>
            
            <div className="space-y-2">
              {filterCategories.freebies.map((item, index) => (
                <label key={index} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input 
                    type="checkbox" 
                    className="w-5 h-5 rounded border-2 border-emerald-500 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  />
                  <span className="text-sm text-gray-700">{item}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* General */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-4">General</h3>
            
            <div className="space-y-2">
              {filterCategories.general.map((item, index) => (
                <label key={index} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input 
                    type="checkbox" 
                    className="w-5 h-5 rounded border-2 border-emerald-500 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  />
                  <span className="text-sm text-gray-700">{item}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Heating, Ventilation, & Air Conditioning */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Heating, Ventilation, & Air Conditioning</h3>
            
            <div className="space-y-2">
              {filterCategories.hvac.map((item, index) => (
                <label key={index} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input 
                    type="checkbox" 
                    className="w-5 h-5 rounded border-2 border-emerald-500 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  />
                  <span className="text-sm text-gray-700">{item}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Outdoor features & Views */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Outdoor features & Views</h3>
            
            <div className="space-y-2">
              {filterCategories.outdoor.map((item, index) => (
                <label key={index} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input 
                    type="checkbox" 
                    className="w-5 h-5 rounded border-2 border-emerald-500 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  />
                  <span className="text-sm text-gray-700">{item}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Reception Services */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Reception Services</h3>
            
            <div className="space-y-2">
              {filterCategories.reception.map((item, index) => (
                <label key={index} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input 
                    type="checkbox" 
                    className="w-5 h-5 rounded border-2 border-emerald-500 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  />
                  <span className="text-sm text-gray-700">{item}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Room Amenities */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Room Amenities</h3>
            
            <div className="space-y-2">
              {filterCategories.roomAmenities.map((item, index) => (
                <label key={index} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input 
                    type="checkbox" 
                    className="w-5 h-5 rounded border-2 border-emerald-500 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  />
                  <span className="text-sm text-gray-700">{item}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Safety & Security */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Safety & Security</h3>
            
            <div className="space-y-2">
              {filterCategories.safety.map((item, index) => (
                <label key={index} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input 
                    type="checkbox" 
                    className="w-5 h-5 rounded border-2 border-emerald-500 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  />
                  <span className="text-sm text-gray-700">{item}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Transportation & Parking */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Transportation & Parking</h3>
            
            <div className="space-y-2">
              {filterCategories.transportation.map((item, index) => (
                <label key={index} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input 
                    type="checkbox" 
                    className="w-5 h-5 rounded border-2 border-emerald-500 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  />
                  <span className="text-sm text-gray-700">{item}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Wellness */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Wellness</h3>
            
            <div className="space-y-2">
              {filterCategories.wellness.map((item, index) => (
                <label key={index} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input 
                    type="checkbox" 
                    className="w-5 h-5 rounded border-2 border-emerald-500 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  />
                  <span className="text-sm text-gray-700">{item}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
