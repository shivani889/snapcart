import mongoose  from "mongoose";

interface IGrocery {
    id?:mongoose.Types.ObjectId,
    name: string,
    category: string,
    price: string,
    unit: string,
    immage: string,
    createdAt?: Date,
    updatedAt?: Date,
}

const grocerySchema = new mongoose.Schema<IGrocery>({
    name: { type: String, required: true },
    category: { type: String,enum:[
        "Fruits & Vegetables",
        "Dairy & Eggs",
        "Rice, Flour & Grains",
        "Snacks & Beverages",
        "spices & Condiments",
        "Beverages & Drinks",
        "Personal Care",
        "Household Essentials",
        "Instant & Ready-to-Eat",
        "Baby Care",
    ] ,required: true },
    price: { type: String, required: true },
    unit: { type: String,
        enum:[
       "kg","g","leter","ml","piece","pack"
    ], 
    required: true },
    immage: { type: String, required: true },
}, {
    timestamps: true,
});

const Grocery = mongoose.models.Grocery || mongoose.model('Grocery', grocerySchema);

export default Grocery;