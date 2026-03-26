package repositories

import (
	"context"
	"fmt"
	"github.com/aethercreek/api/internal/models"
	"github.com/jackc/pgx/v5/pgxpool"
)

type ResourceRepository struct {
	db *pgxpool.Pool
}

func NewResourceRepository(db *pgxpool.Pool) *ResourceRepository {
	return &ResourceRepository{db: db}
}

func (r *ResourceRepository) GetAll(ctx context.Context, search string, category string) ([]models.Resource, error) {
	query := `SELECT id, name, category, description, phone, email, address, hours, website, latitude, longitude, created_at FROM resources WHERE 1=1`
	var args []interface{}
	argCount := 1

	if category != "" {
		query += fmt.Sprintf(` AND category = $%d`, argCount)
		args = append(args, category)
		argCount++
	}

	if search != "" {
		query += fmt.Sprintf(` AND search_vector @@ plainto_tsquery('english', $%d)
			ORDER BY ts_rank(search_vector, plainto_tsquery('english', $%d)) DESC`, argCount, argCount)
		args = append(args, search)
	} else {
		query += ` ORDER BY created_at DESC`
	}

	rows, err := r.db.Query(ctx, query, args...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var resources []models.Resource
	for rows.Next() {
		var res models.Resource
		err := rows.Scan(&res.ID, &res.Name, &res.Category, &res.Description, &res.Phone, &res.Email, &res.Address, &res.Hours, &res.Website, &res.Latitude, &res.Longitude, &res.CreatedAt)
		if err != nil {
			return nil, err
		}
		resources = append(resources, res)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	return resources, nil
}

func (r *ResourceRepository) Create(ctx context.Context, input models.ResourceInput) (*models.Resource, error) {
	query := `
		INSERT INTO resources (name, category, description, website, latitude, longitude)
		VALUES ($1, $2, $3, $4, $5, $6)
		RETURNING id, name, category, description, phone, email, address, hours, website, latitude, longitude, created_at
	`
	var res models.Resource
	err := r.db.QueryRow(ctx, query, input.Name, input.Category, input.Description, input.Website, input.Latitude, input.Longitude).
		Scan(&res.ID, &res.Name, &res.Category, &res.Description, &res.Phone, &res.Email, &res.Address, &res.Hours, &res.Website, &res.Latitude, &res.Longitude, &res.CreatedAt)

	if err != nil {
		return nil, err
	}
	return &res, nil
}

func (r *ResourceRepository) GetResourceByID(ctx context.Context, id int) (*models.Resource, error) {
	var res models.Resource
	err := r.db.QueryRow(ctx, "SELECT id, name, category, description, phone, email, address, hours, website, latitude, longitude, created_at FROM resources WHERE id = $1", id).
		Scan(&res.ID, &res.Name, &res.Category, &res.Description, &res.Phone, &res.Email, &res.Address, &res.Hours, &res.Website, &res.Latitude, &res.Longitude, &res.CreatedAt)
	if err != nil {
		return nil, err
	}

	var details models.ResourceDetail
	err = r.db.QueryRow(ctx, "SELECT id, resource_id, full_biography FROM resource_details WHERE resource_id = $1", id).
		Scan(&details.ID, &details.ResourceID, &details.FullBiography)
	if err == nil {
		res.Details = &details
	}

	rows, err := r.db.Query(ctx, "SELECT id, resource_id, title, description, event_date FROM events WHERE resource_id = $1 ORDER BY event_date ASC", id)
	if err == nil {
		defer rows.Close()
		var events []models.Event
		for rows.Next() {
			var event models.Event
			if err := rows.Scan(&event.ID, &event.ResourceID, &event.Title, &event.Description, &event.EventDate); err == nil {
				events = append(events, event)
			}
		}
		if len(events) > 0 {
			res.Events = &events
		}
	}

	return &res, nil
}

func (r *ResourceRepository) GetEvents(ctx context.Context) ([]models.EventResponse, error) {
	query := `
		SELECT e.id, e.resource_id, e.title, e.description, e.event_date, res.name 
		FROM events e
		JOIN resources res ON e.resource_id = res.id
		WHERE e.event_date >= NOW()
		ORDER BY e.event_date ASC
	`
	rows, err := r.db.Query(ctx, query)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var events []models.EventResponse
	for rows.Next() {
		var event models.EventResponse
		err := rows.Scan(&event.ID, &event.ResourceID, &event.Title, &event.Description, &event.EventDate, &event.ResourceName)
		if err != nil {
			return nil, err
		}
		events = append(events, event)
	}
	
	if events == nil {
		return []models.EventResponse{}, nil
	}
	return events, nil
}

func (r *ResourceRepository) MatchVolunteer(ctx context.Context, skills []string) ([]models.Resource, error) {
	if len(skills) == 0 {
		return []models.Resource{}, nil
	}

	var args []interface{}
	condition := ""
	rankExpr := ""
	
	for i, skill := range skills {
		args = append(args, skill)
		if i > 0 {
			condition += " OR "
			rankExpr += " + "
		}
		condition += fmt.Sprintf("search_vector @@ plainto_tsquery('english', $%d)", i+1)
		rankExpr += fmt.Sprintf("ts_rank(search_vector, plainto_tsquery('english', $%d))", i+1)
	}

	query := fmt.Sprintf(`
		SELECT id, name, category, description, phone, email, address, hours, website, latitude, longitude, created_at 
		FROM resources 
		WHERE %s
		ORDER BY (%s) DESC
		LIMIT 3
	`, condition, rankExpr)

	rows, err := r.db.Query(ctx, query, args...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var resources []models.Resource
	for rows.Next() {
		var res models.Resource
		err := rows.Scan(&res.ID, &res.Name, &res.Category, &res.Description, &res.Phone, &res.Email, &res.Address, &res.Hours, &res.Website, &res.Latitude, &res.Longitude, &res.CreatedAt)
		if err != nil {
			return nil, err
		}
		resources = append(resources, res)
	}

	if resources == nil {
		return []models.Resource{}, nil
	}
	return resources, nil
}
