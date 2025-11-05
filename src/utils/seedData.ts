import { supabase } from '../lib/supabase'

const firstNames = [
  "James", "Mary", "Robert", "Patricia", "John", "Jennifer", "Michael", "Linda", "David", "Elizabeth",
  "William", "Barbara", "Richard", "Susan", "Joseph", "Jessica", "Thomas", "Sarah", "Charles", "Karen",
  "Christopher", "Nancy", "Daniel", "Lisa", "Matthew", "Betty", "Anthony", "Margaret", "Mark", "Sandra",
  "Donald", "Ashley", "Steven", "Kimberly", "Paul", "Emily", "Andrew", "Donna", "Joshua", "Michelle",
  "Kenneth", "Carol", "Kevin", "Amanda", "Brian", "Melissa", "George", "Deborah", "Timothy", "Stephanie",
  "Ronald", "Rebecca", "Jason", "Sharon", "Edward", "Laura", "Jeffrey", "Kimberly", "Ryan", "Emily"
]

const lastNames = [
  "Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez",
  "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin",
  "Lee", "Perez", "Thompson", "White", "Harris", "Sanchez", "Clark", "Ramirez", "Lewis", "Robinson",
  "Walker", "Young", "Allen", "King", "Wright", "Scott", "Torres", "Nguyen", "Hill", "Flores",
  "Green", "Adams", "Baker", "Gonzalez", "Nelson", "Carter", "Mitchell", "Roberts", "Turner", "Phillips"
]

const companies = [
  "Tech Solutions Inc.", "Marketing Pro", "Creative Studios", "HealthFirst Medical", "National Bank",
  "State University", "Taylor & Associates", "Fashion Forward", "BuildRight Construction", "Strategy Consultants",
  "Premium Autos", "Bella Vista Restaurant", "InnovateTech", "Green Earth Foundation", "Media Productions",
  "FitLife Gym", "Secure Insurance Co.", "BookWorm Publishing", "Dream Homes Realty", "Capture Moments",
  "Digital Dynamics", "Global Consulting", "Financial Services Group", "Tech Innovations", "Sales Force Pro",
  "Marketing Experts", "Health Plus", "Education First", "Legal Eagles", "Construction Kings"
]

const jobTitles = [
  "Software Engineer", "Marketing Director", "UX Designer", "Doctor", "Financial Advisor",
  "Professor", "Lawyer", "Store Manager", "Project Manager", "Business Consultant",
  "Sales Manager", "Executive Chef", "CEO", "Program Director", "Video Producer",
  "Personal Trainer", "Insurance Agent", "Editor", "Real Estate Agent", "Photographer",
  "Data Scientist", "Product Manager", "HR Director", "Accountant", "Operations Manager",
  "Business Analyst", "Content Writer", "Graphic Designer", "Web Developer", "Marketing Manager"
]

const streets = [
  "Main St", "Oak Ave", "Pine Rd", "Elm St", "Maple Dr", "Cedar Ln", "Birch Way", "Willow Ave",
  "Aspen Blvd", "Redwood St", "Sequoia Dr", "Dogwood Ln", "Magnolia St", "Poplar Rd", "Sycamore St",
  "Hickory Dr", "Chestnut Ln", "Walnut Blvd", "Spruce St", "Fir Ave", "Pineapple Dr", "Rose Garden Way",
  "Sunset Blvd", "Park Avenue", "River Road", "Mountain View", "Ocean Drive", "Forest Lane"
]

const cities = [
  "San Francisco", "New York", "Los Angeles", "Boston", "Chicago", "Seattle", "Miami", "Dallas",
  "Denver", "Phoenix", "Portland", "Las Vegas", "Austin", "Nashville", "Atlanta", "Charlotte",
  "San Diego", "Philadelphia", "San Antonio", "San Jose", "Houston", "Detroit", "Minneapolis", "Tampa",
  "Denver", "Sacramento", "Baltimore", "Orlando", "Raleigh", "Louisville", "Milwaukee", "Albuquerque"
]

const states = [
  "CA", "NY", "CA", "MA", "IL", "WA", "FL", "TX", "CO", "AZ", "OR", "NV", "TX", "TN", "GA", "NC",
  "CA", "PA", "TX", "CA", "TX", "MI", "MN", "FL", "CO", "CA", "MD", "FL", "NC", "KY", "WI", "NM"
]

const generateRandomContact = (index: number) => {
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)]
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)]
  const company = companies[Math.floor(Math.random() * companies.length)]
  const jobTitle = jobTitles[Math.floor(Math.random() * jobTitles.length)]
  const streetNumber = Math.floor(Math.random() * 9999) + 1
  const street = streets[Math.floor(Math.random() * streets.length)]
  const cityIndex = Math.floor(Math.random() * cities.length)
  const city = cities[cityIndex]
  const state = states[cityIndex]
  const postalCode = String(Math.floor(Math.random() * 90000) + 10000)

  // Generate random birthday between 1960 and 2000
  const year = Math.floor(Math.random() * 41) + 1960
  const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')
  const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')
  const birthday = `${year}-${month}-${day}`

  // Generate random phone number
  const areaCode = Math.floor(Math.random() * 900) + 100
  const exchange = Math.floor(Math.random() * 900) + 100
  const number = Math.floor(Math.random() * 9000) + 1000
  const phone = `+1-${areaCode}-${exchange}-${number}`

  // Generate email
  const emailDomain = ["email.com", "company.org", "design.co", "health.net", "finance.bank", "education.edu"][Math.floor(Math.random() * 6)]
  const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${emailDomain}`

  return {
    first_name: firstName,
    last_name: lastName,
    email: email,
    phone: phone,
    company: company,
    job_title: jobTitle,
    address: `${streetNumber} ${street}`,
    city: city,
    state: state,
    postal_code: postalCode,
    country: "USA",
    birthday: birthday,
    notes: "Randomly generated contact for testing"
  }
}

export const seedDatabase = async (count: number = 10) => {
  try {
    // Get current user
    const { data: { user }, error: userError } = await supabase.auth.getUser()
    if (userError || !user) {
      console.error('No authenticated user found')
      return { success: false, error: 'No authenticated user found' }
    }

    console.log(`Adding ${count} dummy contacts for user:`, user.email)

    // Generate the requested number of random contacts
    const contactsToInsert = Array.from({ length: count }, (_, index) => ({
      ...generateRandomContact(index),
      user_id: user.id
    }))

    const { data, error } = await supabase
      .from('contacts')
      .insert(contactsToInsert)
      .select()

    if (error) {
      console.error('Error inserting dummy data:', error)
      return { success: false, error: error.message }
    }

    console.log(`Successfully added ${data.length} dummy contacts!`)
    return { success: true, count: data.length, data }

  } catch (error) {
    console.error('Error seeding database:', error)
    return { success: false, error: (error as Error).message }
  }
}