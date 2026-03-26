CREATE TABLE resources (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    description TEXT,
    phone VARCHAR(50),
    email VARCHAR(255),
    address VARCHAR(255),
    hours VARCHAR(255),
    website VARCHAR(255),
    latitude DOUBLE PRECISION,
    longitude DOUBLE PRECISION,
    search_vector TSVECTOR,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX resources_search_idx ON resources USING GIN(search_vector);

CREATE OR REPLACE FUNCTION resources_tsvector_trigger() RETURNS trigger AS $$
BEGIN
  new.search_vector :=
    setweight(to_tsvector('english', coalesce(new.name, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(new.category, '')), 'B') ||
    setweight(to_tsvector('english', coalesce(new.description, '')), 'C');
  return new;
END
$$ LANGUAGE plpgsql;

CREATE TRIGGER tsvectorupdate BEFORE INSERT OR UPDATE
ON resources FOR EACH ROW EXECUTE PROCEDURE resources_tsvector_trigger();

CREATE TABLE resource_details (
    id SERIAL PRIMARY KEY,
    resource_id INTEGER REFERENCES resources(id) ON DELETE CASCADE,
    full_biography TEXT
);

CREATE TABLE events (
    id SERIAL PRIMARY KEY,
    resource_id INTEGER REFERENCES resources(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    event_date TIMESTAMP NOT NULL
);

INSERT INTO resources (name, category, description, phone, email, address, hours, latitude, longitude) VALUES
('Satellite High School Music Program', 'Educational & Youth Excellence', 'Elite "Orchestra of Distinction" featuring five tiers of instruction.', '321-779-2000', 'music@satellitehigh.edu', '300 Scorpion Court, Satellite Beach, FL', 'Mon-Fri: 7AM-4PM', 28.1742, -80.5940),
('Satellite Instrumental Music Foundation (SIMF)', 'Educational & Youth Excellence', '501(c)(3) non-profit supporting the instrumental music programs at SHS.', '321-779-2001', 'info@simf.org', '300 Scorpion Court, Satellite Beach, FL', 'Mon-Fri: 9AM-5PM', 28.1742, -80.5940),
('BSA Troop 323', 'Educational & Youth Excellence', 'A youth leadership organization focusing on outdoor skills, community service, and character development in the 32937 area.', '321-555-0323', 'troop323@bsa.org', 'Satellite Beach, FL', 'Wed: 7PM-8:30PM', 28.1760, -80.5900),
('Rhythm In Motion Dance', 'Educational & Youth Excellence', 'Award-winning recreation dance program held at the community center for all ages.', '321-773-6458', 'dance@satellitebeach.gov', '1089 S. Patrick Drive, Satellite Beach, FL', 'Mon-Thu: 3PM-8PM', 28.1678, -80.6050),
('Sustainability Board', 'Environmental Stewardship & Resilience', 'Municipal board offering free solar assessments and implementing the Satellite Beach Sustainability Action Plan.', '321-773-2022', 'sustainability@satellitebeach.gov', '565 Cassia Blvd, Satellite Beach, FL', 'Mon-Fri: 8AM-5PM', 28.1765, -80.5960),
('Sea Turtle Preservation Society (STPS)', 'Environmental Stewardship & Resilience', 'Protecting nesting grounds and wildlife on the Satellite Beach coastline.', '321-676-1701', 'info@seaturtlespacecoast.org', 'Satellite Beach Coastline', 'Daily: 24/7 during season', 28.1820, -80.5880),
('Surfrider Foundation (Space Coast)', 'Environmental Stewardship & Resilience', 'Advocacy group organizing regular beach cleanups at Hightower Beach Park and Pelican Beach Park.', '321-555-7873', 'spacecoast@surfrider.org', 'Hightower Beach Park', 'Weekends: 8AM-12PM', 28.1965, -80.5910),
('David R. Schechter Community Center (DRSCC)', 'Municipal Hub & Events', 'The administrative heart of Satellite Beach recreation, hosting classes, sports, and city events.', '321-773-6458', 'recreation@satellitebeach.gov', '1089 S. Patrick Drive, Satellite Beach, FL', 'Mon-Sat: 8AM-9PM', 28.1678, -80.6050),
('Founders Day', 'Municipal Hub & Events', 'Annual November festival at the DRS Community Center featuring vendors, a parade, and community awards.', '321-773-6458', 'events@satellitebeach.gov', '1089 S. Patrick Drive, Satellite Beach, FL', 'First Saturday of November', 28.1678, -80.6050),
('Satellite Beach Farmers Market', 'Municipal Hub & Events', 'Seasonal open-air market running from October to May on Thursday afternoons.', '321-773-6458', 'market@satellitebeach.gov', '1089 S. Patrick Drive, Satellite Beach, FL', 'Thursdays: 3PM-7PM (Oct-May)', 28.1678, -80.6050),
('Samsons Island Open House', 'Municipal Hub & Events', 'Boat-access only conservation education and nature tours on Samsons Island nature park.', '321-773-2022', 'samsonsisland@satellitebeach.gov', 'Samsons Island, Satellite Beach, FL', 'Sundays: 1PM-4PM', 28.1560, -80.6100);

INSERT INTO resource_details (resource_id, full_biography) VALUES
((SELECT id FROM resources WHERE name = 'Satellite High School Music Program'), 'The Satellite High School "Orchestra of Distinction" provides world-class music education to students in Satellite Beach. With five distinct tiers of instruction, students are able to progress from foundational skills to elite symphonic performance. The program regularly wins state titles and offers students unique travel performance opportunities.'),
((SELECT id FROM resources WHERE name = 'David R. Schechter Community Center (DRSCC)'), 'The DRS Community Center serves as the hub for all municipal recreation in Satellite Beach. In addition to administrative offices, it features multiple large multi-purpose rooms, basketball courts, and outdoor facilities. It is the primary location for summer camps, fitness classes, and civic meetings.'),
((SELECT id FROM resources WHERE name = 'Sustainability Board'), 'The Sustainability Board was formed by the City Council to assist in the implementation of the city''s Sustainability Action Plan. Their core focus includes sea level rise mitigation, solar energy adoption, and community environmental education.');

INSERT INTO events (resource_id, title, description, event_date) VALUES
((SELECT id FROM resources WHERE name = 'Satellite High School Music Program'), 'Spring Symphony Concert', 'Join us for our annual spring concert featuring all five instrumental ensembles.', CURRENT_TIMESTAMP + INTERVAL '14 days'),
((SELECT id FROM resources WHERE name = 'Sustainability Board'), 'Solar Assessment Workshop', 'A free workshop for residents interested in installing solar panels on their homes.', CURRENT_TIMESTAMP + INTERVAL '5 days'),
((SELECT id FROM resources WHERE name = 'David R. Schechter Community Center (DRSCC)'), 'Founders Day Meeting', 'Public planning meeting for the upcoming Founders Day festival.', CURRENT_TIMESTAMP + INTERVAL '2 days'),
((SELECT id FROM resources WHERE name = 'Surfrider Foundation (Space Coast)'), 'Hightower Beach Cleanup', 'Monthly beach sweeping and debris removal. Bags and gloves provided.', CURRENT_TIMESTAMP + INTERVAL '7 days');
