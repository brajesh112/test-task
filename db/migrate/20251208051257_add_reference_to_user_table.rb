class AddReferenceToUserTable < ActiveRecord::Migration[8.0]
  def change
    add_reference :users, :country
    add_reference :users, :city
    add_reference :users, :state
  end
end
