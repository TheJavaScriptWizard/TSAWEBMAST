package models

import "time"

type Resource struct {
	ID          int             `json:"id"`
	Name        string          `json:"name"`
	Category    string          `json:"category"`
	Description string          `json:"description"`
	Phone       *string         `json:"phone,omitempty"`
	Email       *string         `json:"email,omitempty"`
	Address     *string         `json:"address,omitempty"`
	Hours       *string         `json:"hours,omitempty"`
	Website     *string         `json:"website,omitempty"`
	Latitude    *float64        `json:"latitude,omitempty"`
	Longitude   *float64        `json:"longitude,omitempty"`
	CreatedAt   time.Time       `json:"createdAt"`
	Details     *ResourceDetail `json:"details,omitempty"`
	Events      *[]Event        `json:"events,omitempty"`
}

type ResourceDetail struct {
	ID               int    `json:"id"`
	ResourceID       int    `json:"resourceId"`
	FullBiography    string `json:"fullBiography"`
}

type Event struct {
	ID          int       `json:"id"`
	ResourceID  int       `json:"resourceId"`
	Title       string    `json:"title"`
	Description string    `json:"description"`
	EventDate   time.Time `json:"eventDate"`
}

type EventResponse struct {
	Event
	ResourceName string `json:"resourceName"`
}

type ResourceInput struct {
	Name        string  `json:"name"`
	Category    string  `json:"category"`
	Description string  `json:"description"`
	Website     string  `json:"website"`
	Latitude    float64 `json:"latitude"`
	Longitude   float64 `json:"longitude"`
}
