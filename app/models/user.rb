class User < ApplicationRecord
  validates :first_name,:last_name, :age, :mobile_number, presence: true
  validates :age, numericality: { only_integer: true, in: 0..110 }
  validates :mobile_number, format: { with: /\A\d{10}\z/, message: 'Number should be of 10 digits only'}
  belongs_to :country, optional: true
  belongs_to :state, optional: true
  belongs_to :city, optional: true
end
